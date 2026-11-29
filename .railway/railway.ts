import {
  type BuildConfig,
  defineRailway,
  github,
  project,
  service,
} from "railway/iac";

function dockerBuildConfig({
  dockerfilePath,
  watchPatterns,
}: {
  dockerfilePath: string;
  watchPatterns?: string[];
}): Partial<BuildConfig> {
  return {
    buildEnvironment: "V3",
    builder: "DOCKERFILE",
    dockerfilePath,
    watchPatterns,
  };
}

export default defineRailway(() => {
  const cv = service("cv", {
    source: github("conor-ob/cv", { checkSuites: true }),
    domains: ["cv.conorob.me"],
    build: dockerBuildConfig({
      dockerfilePath: "apps/web/Dockerfile",
    }),
    deploy: {
      healthcheckPath: "/",
      multiRegionConfig: {
        "europe-west4-drams3a": {
          numReplicas: 1,
        },
      },
    },
  });

  return project("cv", {
    resources: [cv],
  });
});
