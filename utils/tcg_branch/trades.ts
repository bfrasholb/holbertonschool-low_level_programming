import Fastify from "fastify";
import TradeController from "@/controllers/tradeController.js";

const controller = new TradeController();

export default async function tradeRoutes(fastify: Fastify.FastifyInstance) {
	fastify.get("/", controller.tradesGet);
}
