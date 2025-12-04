
import gulp from "gulp";
import shell from "gulp-shell";

const parcelServe = shell.task("parcel src/index.html");
const parcelBuild = shell.task("parcel build src/index.html --dist-dir dist");
const unitTests = shell.task("npm run test:unit");
const cypressRun = shell.task("npx cypress run");

export const serve = parcelServe;
export const build = parcelBuild;
export const test = unitTests;
export const e2e = cypressRun;

export default serve;
