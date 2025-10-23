import type { IEvent } from "@/event-bus/IEvent";
import type { IEventHandler } from "@/event-bus/IEventHandler";

export interface IEventBus {
	publish(events: IEvent | IEvent[]): Promise<void>;
	subscribe(eventName: string, handler: IEventHandler): void;
}
