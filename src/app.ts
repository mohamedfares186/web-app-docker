import express from "express";
import type { Request, Response, NextFunction } from "express";
import path from "path";
import { fileURLToPath } from "url";


const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));

app.get("/favicon.ico", (req: Request, res: Response) => {
	return res.status(200).sendFile(path.join(__dirname, "../public/assets", "favicon.svg"));
});

app.get("/", (req: Request, res: Response) => {
	return res.status(200).sendFile(path.join(__dirname, "../public", "index.html"));
});

app.use((req: Request, res: Response, next: NextFunction) => {
	return res.status(404).send("<h1>404 Page Not Found</h1>");
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
	console.error({
		status: res.statusCode,
		method: req.method
	});
	return res.status(500).send("<h1>500 Internal Server Error</h1>");
})

export default app;
