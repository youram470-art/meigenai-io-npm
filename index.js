const metadata = {
  name: "meigenai.io",
  homepage: "https://meigenai.io",
  packageName: "meigenai-io",
  contentPath: "content",
  appPath: "src/app",
  description: "Meigen AI website package metadata for publishing and integration workflows.",
};

function getSiteInfo() {
  return metadata;
}

module.exports = {
  metadata,
  getSiteInfo,
};
