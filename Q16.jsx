const result = items
  .filter(i => i.active)
  .filter(i => i.name.includes(search))
  .sort((a, b) => a.name.localeCompare(b.name));
