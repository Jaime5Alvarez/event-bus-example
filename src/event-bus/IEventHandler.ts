import type { IEvent } from "@/event-bus/IEvent";

export interface IEventHandler<T extends IEvent = IEvent> {
	handle(event: T): Promise<void>;
}

export interface IEventSubscriber {
	eventName(): string;
	handler(): IEventHandler;
}
