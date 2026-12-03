import {
  AWS_IDENTITY_POOL_ID,
  IS_HLS_INGEST_DEPLOYED,
  IS_FFMPEG_DEPLOYED,
} from "@/constants";
import {
  AppLayout,
  BreadcrumbGroup,
  ContentLayout,
  Flashbar,
  SideNavigation,
} from "@cloudscape-design/components";
import { Outlet, useLocation } from "react-router";
import Header from "@/components/Header";
import ErrorBoundary from "@/components/ErrorBoundary";
import { useState } from "react";
import useAlertsStore from "@/stores/useAlertsStore";
import { useFollowLink } from "@/hooks/useFollowLink";
import { useCapability } from "@/hooks/useCapability";

import type { SideNavigationProps } from "@cloudscape-design/components";

const Layout = () => {
  const [navigationOpen, setNavigationOpen] = useState(true);
  const alertItems = useAlertsStore((state) => state.alertItems);
  const { pathname } = useLocation();
  const followLink = useFollowLink();
  const hasProfiles = useCapability("/service/profiles");

  const breadCrumbs = () => {
    let breadCrumbPath = pathname;
    if (
      breadCrumbPath.startsWith("/player") ||
      breadCrumbPath.startsWith("/hlsplayer") ||
      breadCrumbPath.startsWith("/diagram")
    ) {
      const splitPath = pathname.split("/").filter((p) => p !== "");
      splitPath.push(splitPath.splice(0, 1)[0]);
      breadCrumbPath = "/" + splitPath.join("/");
    }
    const hrefs = breadCrumbPath
      .split("/")
      .slice(1)
      .reduce(
        (allPaths, subPath) => {
          const lastPath = allPaths[allPaths.length - 1];
          allPaths.push(
            lastPath.endsWith("/")
              ? lastPath + subPath
              : `${lastPath}/${subPath}`,
          );
          return allPaths;
        },
        ["/"],
      );
    return hrefs.map((href) => ({
      text: href === "/" ? "home" : (href.split("/").at(-1) ?? ""),
      href,
    }));
  };

  const getNavItems = () => {
    const items = [
      {
        type: "section-group",
        title: "TAMS",
        items: [
          { type: "link", text: "Sources", href: "/sources" },
          { type: "link", text: "Flows", href: "/flows" },
          ...(hasProfiles
            ? [{ type: "link", text: "Profiles", href: "/profiles" }]
            : []),
          { type: "link", text: "Webhooks", href: "/webhooks" },
        ],
      },
    ];

    if (AWS_IDENTITY_POOL_ID) {
      if (IS_HLS_INGEST_DEPLOYED) {
        items.push({
          type: "section-group",
          title: "Ingest",
          items: [
            {
              type: "link",
              text: "MediaLive HLS Channels",
              href: "/hls-channels",
            },
            { type: "link", text: "MediaConvert HLS Jobs", href: "/hls-jobs" },
            { type: "link", text: "HLS Ingests", href: "/workflows" },
          ],
        });
      }

      if (IS_FFMPEG_DEPLOYED) {
        items.push({
          type: "section-group",
          title: "FFmpeg",
          items: [
            { type: "link", text: "Export", href: "/ffmpeg-exports" },
            { type: "link", text: "Rules", href: "/ffmpeg-rules" },
            { type: "link", text: "Jobs", href: "/ffmpeg-jobs" },
          ],
        });
      }

      items.push({
        type: "section-group",
        title: "MediaConvert",
        items: [
          { type: "link", text: "TAMS Jobs", href: "/mediaconvert-tams-jobs" },
        ],
      });
    }

    return items;
  };

  return (
    <>
      <Header />
      <AppLayout
        notifications={<Flashbar items={alertItems} stackItems />}
        breadcrumbs={
          <BreadcrumbGroup onFollow={followLink} items={breadCrumbs()} />
        }
        navigationOpen={navigationOpen}
        onNavigationChange={({ detail }) => setNavigationOpen(detail.open)}
        navigation={
          <SideNavigation
            activeHref={pathname}
            onFollow={followLink}
            items={getNavItems() as SideNavigationProps.Item[]}
          />
        }
        toolsHide
        content={
          <ContentLayout disableOverlap>
            <ErrorBoundary resetKey={pathname}>
              <Outlet />
            </ErrorBoundary>
          </ContentLayout>
        }
        maxContentWidth={Number.MAX_VALUE}
      />
    </>
  );
};

export default Layout;
