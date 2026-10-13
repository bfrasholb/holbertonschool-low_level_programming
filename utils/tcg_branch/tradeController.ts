import Facade from "@/services/facade.js";
import type { FastifyRequest, FastifyReply } from "fastify";

const facade = new Facade();

export default class tradeController {
	async tradesGet(_request: FastifyRequest, reply: FastifyReply) {
		const trades = await facade.listTrades();
		return reply.code(200).send(trades);
	}
}
