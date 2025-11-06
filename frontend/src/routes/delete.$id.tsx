import { Box, Button, Card, Heading, Stack, Text } from "@chakra-ui/react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { toaster } from "@/components/ui/toaster"
import type { Car } from "@/types"

export const Route = createFileRoute("/delete/$id")({
	component: DeleteCar,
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

function DeleteCar() {
	const { id } = Route.useParams()
	const navigate = useNavigate()

	const car = mockCars.find((c) => c.id === Number(id))

	function handleDelete() {
		toaster.create({
			title: "Carro excluído com sucesso!",
			type: "success",
			duration: 2000,
		})

		navigate({ to: "/" })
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
		<Box p={8} maxW="500px" mx="auto">
			<Heading size="lg" mb={6}>
				Excluir Carro
			</Heading>

			<Card.Root>
				<Card.Body>
					<Stack gap={4}>
						<Text>Tem certeza que deseja excluir este carro?</Text>

						<Box p={4} bg="bg.muted" borderRadius="md" borderWidth="1px">
							<Text fontWeight="bold">
								{car.model} - {car.manufacturer}
							</Text>
							<Text fontSize="sm" color="fg.muted">
								Ano: {car.year}
							</Text>
							<Text fontSize="sm" color="fg.muted">
								R$ {car.price.toLocaleString("pt-BR")}
							</Text>
						</Box>

						<Text fontSize="sm" color="red.500">
							Esta ação não pode ser desfeita.
						</Text>

						<Stack direction="row" gap={3} mt={4}>
							<Button colorScheme="red" flex={1} onClick={handleDelete}>
								Excluir
							</Button>
							<Button
								variant="outline"
								flex={1}
								onClick={() => navigate({ to: "/" })}
							>
								Cancelar
							</Button>
						</Stack>
					</Stack>
				</Card.Body>
			</Card.Root>
		</Box>
	)
}
