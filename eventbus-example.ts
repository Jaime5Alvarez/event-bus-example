/**
 * Este archivo demuestra cómo configurar y usar el EventBus
 * con handlers reales para eventos de dominio
 */

import { EventBus } from "@/event-bus/EventBus";
import type { IEventHandler } from "@/event-bus/IEventHandler";
import { Product } from "@/products/domain/aggregate";
import { ProductCreatedEvent } from "@/products/domain/events/ProductCreatedEvent";

class ProductCreatedHandlerDataAnalytics
	implements IEventHandler<ProductCreatedEvent>
{
	async handle(event: ProductCreatedEvent): Promise<void> {
		console.log(
			`Product created for the data analytics team: ${event.product.name}`,
		);
	}
}

class ProductCreatedHandlerInventory
	implements IEventHandler<ProductCreatedEvent>
{
	async handle(event: ProductCreatedEvent): Promise<void> {
		console.log(
			`Product created for the inventory team: ${event.product.name}`,
		);
	}
}

class ProductCreatedHandlerEcommerce
	implements IEventHandler<ProductCreatedEvent>
{
	async handle(event: ProductCreatedEvent): Promise<void> {
		console.log(
			`Product created for the ecommerce team: ${event.product.name}`,
		);
	}
}

const eventBus = new EventBus();

eventBus.subscribe(
	ProductCreatedEvent.EVENT_NAME,
	new ProductCreatedHandlerDataAnalytics(),
);
eventBus.subscribe(
	ProductCreatedEvent.EVENT_NAME,
	new ProductCreatedHandlerInventory(),
);
eventBus.subscribe(
	ProductCreatedEvent.EVENT_NAME,
	new ProductCreatedHandlerEcommerce(),
);

const newProduct = new Product(
	"123e4567-e89b-12d3-a456-426614174000",
	"Product 1",
	"Product 1 description",
	"100",
	"Red",
	new Date(),
	new Date(),
);

eventBus.publish(new ProductCreatedEvent(newProduct, new Date()));
