import _ from "lodash";

export default (data1, data2) => {
  const keys1 = Object.keys(data1);
  const keys2 = Object.keys(data2);
  const keys = _.union(keys1, keys2);
  const sortedKeys = _.sortBy(keys);

  const result = [];
  for (const key of sortedKeys) {
    if (!Object.hasOwn(data1, key)) {
      const change = {
        key,
        value: data2[key],
        type: "added",
      };
      result.push(change);
    } else if (!Object.hasOwn(data2, key)) {
      const change = {
        key,
        value: data1[key],
        type: "deleted",
      };
      result.push(change);
    } else if (data1[key] !== data2[key]) {
      const change = {
        key,
        oldValue: data1[key],
        newValue: data2[key],
        type: "changed",
      };
      result.push(change);
    } else {
      const change = {
        key,
        value: data1[key],
        type: "unchanged",
      };
      result.push(change);
    }
  }

  return result;
};
