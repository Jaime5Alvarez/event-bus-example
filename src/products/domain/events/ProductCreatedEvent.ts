import { DomainEvent } from "@/event-bus/IEvent";
import type { Product } from "@/products/domain/aggregate";

export class ProductCreatedEvent extends DomainEvent<Product> {
	static readonly EVENT_NAME = "product.created";

	constructor(
		public readonly product: Product,
		occurredOn?: Date,
	) {
		super(ProductCreatedEvent.EVENT_NAME, product.id, product, occurredOn);
	}
}
