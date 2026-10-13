[200~/**  Card Functions */

async getCard(id: string): Promise<Card> {
const card = await this.card_repo.get(id);
if (card === null) {
throw new NotFoundError(Card not Found);
}
return card;
}

async searchCards(filters: cardSearchQuery) {
return this.card_repo.search(filters);
}

async listSets() {
return this.card_repo.listSets();
}
~
