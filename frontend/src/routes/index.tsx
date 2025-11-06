import {
	Badge,
	Box,
	Button,
	Card,
	EmptyState,
	FormatNumber,
	Heading,
	HStack,
	Image,
	SimpleGrid,
	Stack,
	Text,
	VStack,
} from "@chakra-ui/react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { LuCar } from "react-icons/lu"
import type { Car } from "@/types"

export const Route = createFileRoute("/")({
	component: CarGarageHome,
})

const mockCars: Car[] = [
	{
		id: 1,
		model: "Golf GTI",
		manufacturer: "Volkswagen",
		year: 2020,
		price: 180000,
		status: "selling",
		description: "2.0 TSI, DSG, 230cv",
		imageUrl:
			"https://images.unsplash.com/flagged/photo-1571380513450-edea6ae8344a?w=800&q=80",
	},
	{
		id: 2,
		model: "Civic Si",
		manufacturer: "Honda",
		year: 2019,
		price: 165000,
		status: "sold",
		description: "1.5 turbo, 208cv",
		imageUrl:
			"https://images.unsplash.com/photo-1654870645973-afeed2419337?w=800&q=80",
	},
	{
		id: 3,
		model: "RS 6",
		manufacturer: "Audi",
		year: 2013,
		price: 350000,
		status: "selling",
		description: "V8 4.0, 560cv",
		imageUrl:
			"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
	},
]

function CarGarageHome() {
	const navigate = useNavigate()
	const [cars, _setCars] = useState<Car[]>(mockCars)

	// function handleDelete(id: number) {
	// 	setCars((prev) => prev.filter((c) => c.id !== id))
	// 	toaster.create({
	// 		title: "Carro removido",
	// 		duration: 2000,
	// 	})
	// }

	return (
		<Box p={8}>
			<HStack justify="space-between" mb={6}>
				<Heading size="lg">CarGarage</Heading>
				<Button colorScheme="teal" onClick={() => navigate({ to: "/add" })}>
					Adicionar carro
				</Button>
			</HStack>

			<SimpleGrid columns={[1, 2, 3]} gap={6}>
				{cars.map((car) => (
					<Card.Root
						key={car.id}
						borderWidth="1px"
						borderRadius="lg"
						shadow="md"
						cursor="pointer"
						transition="all 0.3s ease"
						_hover={{
							transform: "translateY(-8px)",
							shadow: "xl",
							borderColor: "teal.500",
						}}
						onClick={() =>
							navigate({ to: "/cars/$id", params: { id: car.id.toString() } })
						}
						overflow="hidden"
					>
						{car.imageUrl && (
							<Image
								src={car.imageUrl}
								alt={`${car.manufacturer} ${car.model}`}
								objectFit="cover"
								height="200px"
								width="100%"
							/>
						)}

						<Card.Header>
							<Heading size="md">
								{car.model}{" "}
								<Badge
									colorScheme={car.status === "sold" ? "red" : "green"}
									ml={2}
								>
									{car.status === "sold" ? "Vendido" : "À venda"}
								</Badge>
							</Heading>
							<Text fontSize="sm" color="gray.500">
								{car.manufacturer} • {car.year}
							</Text>
						</Card.Header>

						<Card.Body>
							<Text>{car.description}</Text>
							<Text fontWeight="bold" mt={3}>
								<FormatNumber
									value={car.price}
									style="currency"
									currency="BRL"
								/>
							</Text>
						</Card.Body>

						<Card.Footer>
							<Stack direction="row" gap={3}>
								<Button
									size="sm"
									variant="outline"
									colorScheme="blue"
									onClick={(e) => {
										e.stopPropagation()
										navigate({
											to: "/edit/$id",
											params: { id: car.id.toString() },
										})
									}}
								>
									Editar
								</Button>
								<Button
									size="sm"
									colorScheme="red"
									onClick={(e) => {
										e.stopPropagation()
										navigate({
											to: "/delete/$id",
											params: { id: car.id.toString() },
										})
									}}
								>
									Excluir
								</Button>
							</Stack>
						</Card.Footer>
					</Card.Root>
				))}
			</SimpleGrid>

			{cars.length === 0 && (
				<EmptyState.Root>
					<EmptyState.Content>
						<EmptyState.Indicator>
							<LuCar />
						</EmptyState.Indicator>
						<VStack textAlign="center">
							<EmptyState.Title>Sua garagem está vazia</EmptyState.Title>
							<EmptyState.Description>
								Adicione carros para começar sua coleção
							</EmptyState.Description>
						</VStack>
					</EmptyState.Content>
				</EmptyState.Root>
			)}
		</Box>
	)
}
