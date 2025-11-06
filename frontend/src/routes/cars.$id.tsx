import {
	Badge,
	Box,
	Button,
	Card,
	FormatNumber,
	Heading,
	Image,
	Stack,
	Text,
} from "@chakra-ui/react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import type { Car } from "@/types"

export const Route = createFileRoute("/cars/$id")({
	component: CarDetails,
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

function CarDetails() {
	const { id } = Route.useParams()
	const navigate = useNavigate()

	const car = mockCars.find((c) => c.id === Number(id))

	if (!car) {
		return (
			<Box p={8} textAlign="center">
				<Heading size="md">Carro não encontrado</Heading>
				<Button mt={4} onClick={() => navigate({ to: "/" })}>
					Voltar
				</Button>
			</Box>
		)
	}

	return (
		<Box p={8} maxW="600px" mx="auto">
			<Heading size="lg" mb={6}>
				Detalhes do Carro
			</Heading>

			<Card.Root overflow="hidden">
				{car.imageUrl && (
					<Image
						src={car.imageUrl}
						alt={`${car.manufacturer} ${car.model}`}
						objectFit="cover"
						height="300px"
						width="100%"
					/>
				)}

				<Card.Header>
					<Heading size="md">
						{car.model}{" "}
						<Badge colorScheme={car.status === "sold" ? "red" : "green"}>
							{car.status === "sold" ? "Vendido" : "À venda"}
						</Badge>
					</Heading>
				</Card.Header>

				<Card.Body>
					<Stack gap={3}>
						<Box>
							<Text fontSize="sm" color="gray.500">
								Fabricante
							</Text>
							<Text fontWeight="medium">{car.manufacturer}</Text>
						</Box>

						<Box>
							<Text fontSize="sm" color="gray.500">
								Ano
							</Text>
							<Text fontWeight="medium">{car.year}</Text>
						</Box>

						<Box>
							<Text fontSize="sm" color="gray.500">
								Preço
							</Text>
							<Text fontWeight="bold" fontSize="xl" color="teal.500">
								<FormatNumber
									value={car.price}
									style="currency"
									currency="BRL"
								/>{" "}
							</Text>
						</Box>

						<Box>
							<Text fontSize="sm" color="gray.500">
								Descrição
							</Text>
							<Text fontWeight="medium">{car.description}</Text>
						</Box>
					</Stack>
				</Card.Body>

				<Card.Footer>
					<Stack direction="row" gap={3} width="100%">
						<Button
							colorScheme="blue"
							flex={1}
							onClick={() => navigate({ to: "/edit/$id", params: { id } })}
						>
							Editar
						</Button>
						<Button
							colorScheme="red"
							flex={1}
							onClick={() => navigate({ to: "/delete/$id", params: { id } })}
						>
							Excluir
						</Button>
					</Stack>
				</Card.Footer>
			</Card.Root>

			<Button mt={4} variant="outline" onClick={() => navigate({ to: "/" })}>
				Voltar para lista
			</Button>
		</Box>
	)
}
