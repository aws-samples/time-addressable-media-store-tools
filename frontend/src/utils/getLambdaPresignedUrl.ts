import { AwsV4Signer } from "aws4fetch";
import { AWS_REGION } from "@/constants";
import type { AwsCredentialIdentity } from "@aws-sdk/types";

type GetLambdaPresignedUrlParams = {
  functionUrl: string;
  path: string;
  credentials: () => Promise<AwsCredentialIdentity>;
};

const getLambdaPresignedUrl = async ({
  functionUrl,
  path,
  credentials,
}: GetLambdaPresignedUrlParams): Promise<string> => {
  const url = new URL(path, functionUrl);
  // A path starting with `//host` or `https://host` replaces the host when resolved, so never
  // sign a URL that is not on the function URL's origin.
  if (url.origin !== new URL(functionUrl).origin) {
    throw new Error(`Refusing to sign a URL outside ${functionUrl}`);
  }
  const resolvedCredentials = await credentials();

  const signer = new AwsV4Signer({
    url: url.toString(),
    method: "GET",
    accessKeyId: resolvedCredentials.accessKeyId,
    secretAccessKey: resolvedCredentials.secretAccessKey,
    sessionToken: resolvedCredentials.sessionToken,
    region: AWS_REGION,
    service: "lambda",
    signQuery: true,
  });

  const { url: signedUrl } = await signer.sign();
  return signedUrl.toString();
};

export default getLambdaPresignedUrl;
