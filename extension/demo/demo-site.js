(() => {
  const demoSite = ChatSites.forLocation(liveDemoLocation);
  ChatSites.forLocation = () => demoSite;
})();
