import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("hello", "routes/hello.tsx"),
    route("photos/:id", "Photos/PhotoDetail.tsx"),

] satisfies RouteConfig;
