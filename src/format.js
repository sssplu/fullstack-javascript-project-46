export default (diffResult) => {
  let result = `{`;

  for (const change of diffResult) {
    switch (change.type) {
      case "added":
        result = result + `\n  + ${change.key}: ${change.value}`;
        break;

      case "deleted":
        result = result + `\n  - ${change.key}: ${change.value}`;
        break;

      case "changed":
        result = result + `\n  - ${change.key}: ${change.oldValue}`;
        result = result + `\n  + ${change.key}: ${change.newValue}`;
        break;

      case "unchanged":
        result = result + `\n    ${change.key}: ${change.value}`;
        break;
    }
  }

  return result + `\n}`;
};
