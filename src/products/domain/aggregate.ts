export class Product {
	constructor(
		public readonly id: string,
		public readonly name: string,
		public readonly description: string,
		public readonly price: string,
		public readonly color: string,
		public readonly createdAt: Date,
		public readonly updatedAt: Date,
	) {}
}
