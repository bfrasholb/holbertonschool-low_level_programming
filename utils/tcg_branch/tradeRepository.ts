import NotFoundError from "@errortypes/notFoundError.js";
import Repository from "@/persistence/repository.js";
import { prisma } from "@/utils/prisma.js";
import type { Card, Prisma, PrismaClient } from "@prisma/client";
import type { CardSearchFilters } from "@/types/cardObjects.js";

export type CardSummary = Omit<Card, "rawData">;

export default class tradeRepository extends Repository<CardSummary> {
	db: PrismaClient;
	constructor() {
		super();
		this.db = prisma;
	}

	async add() {
		throw NotFoundError;
	}
	async listTrades() {
		throw NotFoundError;
	}
	async update() {
		throw NotFoundError;
	}
	async search() {
		throw NotFoundError;
	}
}
