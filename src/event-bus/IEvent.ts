export interface IEvent<T = unknown> {
	readonly eventName: string;
	readonly aggregateId: string;
	readonly occurredOn: Date;
	readonly data: T;
}

export abstract class DomainEvent<T = unknown> implements IEvent<T> {
	public readonly occurredOn: Date;

	constructor(
		public readonly eventName: string,
		public readonly aggregateId: string,
		public readonly data: T,
		occurredOn?: Date,
	) {
		this.occurredOn = occurredOn || new Date();
	}
}
