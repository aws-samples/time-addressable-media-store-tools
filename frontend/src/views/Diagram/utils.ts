import { formatPrecedence, nodeSize } from "./constants";
import { TAMS_PAGE_LIMIT } from "@/constants";
import paginationFetcher from "@/utils/paginationFetcher";
import type { Flow, Source } from "@/types/tams";
import type { ApiClient } from "@/types/utils";

type Entity = Flow | Source;
type EntityGraph = Record<string, Entity>;

const isFlow = (entity: Entity): entity is Flow => {
  return "source_id" in entity;
};

const getEntities = async (
  api: ApiClient,
  path: string,
  graph: EntityGraph = {},
  // Paths already fetched or being fetched. A path is added before its request starts, so
  // parallel branches of the walk never fetch the same record twice.
  visited: Set<string> = new Set(),
) => {
  if (visited.has(path)) return graph;
  visited.add(path);

  // Fetch current path data
  const { data: resp } = await api.get<Entity>(path);
  graph[path] = resp;

  // Collect all promises for parallel execution
  const promises: Promise<EntityGraph>[] = [];
  const visit = (childPath: string) => {
    if (!visited.has(childPath)) {
      promises.push(getEntities(api, childPath, graph, visited));
    }
  };

  if (isFlow(resp)) {
    visit(`/sources/${resp.source_id}`);
  } else {
    // A source's flows are added to the graph from this listing; they are not walked further.
    const sourceFlows = await paginationFetcher<Flow>(
      `/flows?source_id=${resp.id}&limit=${TAMS_PAGE_LIMIT}`,
      api,
    );
    sourceFlows.forEach((flow) => {
      const flowPath = `/flows/${flow.id}`;
      if (!visited.has(flowPath)) {
        visited.add(flowPath);
        graph[flowPath] = flow;
      }
    });
  }

  // Handle collected_by
  if (resp.collected_by) {
    const type = isFlow(resp) ? "flows" : "sources";
    resp.collected_by.forEach((collection) => visit(`/${type}/${collection}`));
  }

  // Handle flow collections
  if (isFlow(resp) && resp.flow_collection) {
    resp.flow_collection.forEach((collection) =>
      visit(`/flows/${collection.id}`),
    );
  }

  // Handle source collections
  if (!isFlow(resp) && resp.source_collection) {
    resp.source_collection.forEach((collection) =>
      visit(`/sources/${collection.id}`),
    );
  }

  // Wait for all recursive calls to complete
  await Promise.all(promises);

  return graph;
};

const getPositions = (entities: Entity[]) => {
  const nodeSpacing = {
    horizontal: 30,
    vertical: 15,
  };
  const rows = [
    entities
      .filter(
        (elem) => !isFlow(elem) && elem.format === "urn:x-nmos:format:multi",
      )
      .map((elem) => elem.id),
    formatPrecedence
      .map((format) =>
        entities
          .filter((elem) => !isFlow(elem) && elem.format === format)
          .map((elem) => elem.id),
      )
      .flat(),
    entities
      .filter(
        (elem) => isFlow(elem) && elem.format === "urn:x-nmos:format:multi",
      )
      .map((elem) => elem.id),
    formatPrecedence
      .map((format) =>
        entities
          .filter((elem) => isFlow(elem) && elem.format === format)
          .map((elem) => elem.id),
      )
      .flat(),
  ];
  const rowLength = Math.max(...rows.map((row) => row.length));
  return Object.fromEntries(
    rows.flatMap((row, y) =>
      row.map((id, x) => [
        id,
        {
          x:
            (nodeSize.width + nodeSpacing.horizontal) *
            ((rowLength - row.length) / 2 + x),
          y: (nodeSize.height + nodeSpacing.vertical) * y,
        },
      ]),
    ),
  );
};

export const getElements = async (api: ApiClient, path: string) => {
  // Get a list of all Sources and Flows related to the input entity.
  const entities = await getEntities(api, path).then((graph) =>
    Object.values(graph),
  );
  const positions = getPositions(entities);

  // Create a lookup to allow translation of flowId -> sourceId
  const flowSourceMap = Object.fromEntries(
    entities
      .filter((elem) => isFlow(elem))
      .map((flow) => [flow.id, flow.source_id]),
  );

  // Create list of Elements representing the nodes alone
  const nodes = entities.map((node) => {
    const type = isFlow(node) ? "flow" : "source";
    const classes = [type, node.format.split(":")[3]];
    if (isFlow(node) && node.container) classes.push("container");
    return {
      data: {
        id: `${type}s/${node.id}`,
        label: `${type.toUpperCase()} (${node.format.split(":")[3]})\n\nid: ${
          node.id
        }\n\ndesc: ${node.description}\n\nlabel: ${node.label}`,
      },
      selectable: false,
      selected: node.id == path.split("/")[2],
      classes,
      position: positions[node.id],
    };
  });

  // Create list of elements representing the collects relationships, either for Flows or Sources
  const collectsEdges = entities
    .filter((elem) => isFlow(elem))
    .flatMap((flow) =>
      (flow.flow_collection || []).flatMap((col) => [
        {
          data: {
            source: `flows/${flow.id}`,
            target: `flows/${col.id}`,
            id: `${flow.id}|${col.id}`,
          },
          classes: ["collects"],
        },
        {
          data: {
            source: `sources/${flowSourceMap[flow.id]}`,
            target: `sources/${flowSourceMap[col.id]}`,
            id: `${flowSourceMap[flow.id]}|${flowSourceMap[col.id]}`,
          },
          classes: ["collects", "implied"],
        },
      ]),
    )
    .filter(
      (value, index, self) =>
        index === self.findIndex((t) => t.data.id === value?.data.id),
    );

  // Create list of elements representing the represents relationships
  const representsEdges = entities
    .filter((elem) => isFlow(elem))
    .map((flow) => ({
      data: {
        source: `flows/${flow.id}`,
        target: `sources/${flow.source_id}`,
        id: `${flow.id}|${flow.source_id}`,
      },
      classes: ["represents"],
    }));

  // Drop edges to entities that were not loaded, e.g. a collected flow that the walk never
  // reached: the graph library throws on an edge whose source or target node does not exist.
  const nodeIds = new Set(nodes.map((node) => node.data.id));
  const edges = [...collectsEdges, ...representsEdges].filter(
    (edge) => nodeIds.has(edge.data.source) && nodeIds.has(edge.data.target),
  );

  // return combined list of all elements
  return [...nodes, ...edges];
};

export default getElements;
