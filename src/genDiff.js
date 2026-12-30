import parse from "./parse.js";
import getDiff from "./diff.js";
import format from "./format.js";

const genDiff = (file1, file2) => {
  const parsedFile1 = parse(file1);
  const parsedFile2 = parse(file2);

  const diff = getDiff(parsedFile1, parsedFile2);
  return format(diff);
};

export default genDiff;
