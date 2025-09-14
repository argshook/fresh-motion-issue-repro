import { App } from "fresh";
import { type State } from "./utils.ts";
export const app = new App<State>().fsRoutes();
