import type { IEvent } from "@/event-bus/IEvent";
import type { IEventBus } from "@/event-bus/IEventBus";
import type { IEventHandler } from "@/event-bus/IEventHandler";

export class EventBus implements IEventBus {
	private handlers: Map<string, IEventHandler[]> = new Map();

	subscribe(eventName: string, handler: IEventHandler): void {
		if (!this.handlers.has(eventName)) {
			this.handlers.set(eventName, []);
		}

		this.handlers.get(eventName)!.push(handler);
		console.log(`[EventBus] Subscribed to event: ${eventName}`);
	}

	async publish(events: IEvent | IEvent[]): Promise<void> {
		const eventArray = Array.isArray(events) ? events : [events];

		for (const event of eventArray) {
			await this.publishSingle(event);
		}
	}

	private async publishSingle(event: IEvent): Promise<void> {
		const eventHandlers = this.handlers.get(event.eventName);

		if (!eventHandlers || eventHandlers.length === 0) {
			console.log(`[EventBus] No handlers found for event: ${event.eventName}`);
			return;
		}

		console.log(
			`[EventBus] Publishing event: ${event.eventName} with ${eventHandlers.length} handlers`,
		);

		const handlerPromises = eventHandlers.map(async (handler) => {
			try {
				await handler.handle(event);
				console.log(
					`[EventBus] Handler executed successfully for event: ${event.eventName}`,
				);
			} catch (error) {
				console.error(
					`[EventBus] Handler failed for event: ${event.eventName}`,
					error,
				);
				// En producción podrías enviar esto a un servicio de monitoreo
				// throw error; // Descomenta si quieres que falle toda la operación
			}
		});

		await Promise.all(handlerPromises);
	}
}
