import {
	Badge,
	Box,
	Button,
	Card,
	FormatNumber,
	Heading,
	Image,
	Spinner,
	Stack,
	Text,
} from "@chakra-ui/react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useCar } from "@/http/use-cars"

export const Route = createFileRoute("/cars/$id")({
	component: CarDetails,
})

function CarDetails() {
	const { id } = Route.useParams()
	const navigate = useNavigate()
	const { car, loading } = useCar(id)

	if (loading) {
		return (
			<Box p={8} textAlign="center">
				<Spinner size="xl" color="teal.500" />
				<Text mt={4}>Carregando dados do carro...</Text>
			</Box>
		)
	}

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
