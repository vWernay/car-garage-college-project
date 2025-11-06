export type Car = {
	id: number
	model: string
	manufacturer: string
	year: number
	price: number
	status: "selling" | "sold"
	description: string
	imageUrl?: string
}
