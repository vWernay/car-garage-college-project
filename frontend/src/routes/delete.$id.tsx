import { Box, Button, Card, Heading, Spinner, Stack, Text } from "@chakra-ui/react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { toaster } from "@/components/ui/toaster"
import { useCar, useDeleteCar } from "@/http/use-cars"

export const Route = createFileRoute("/delete/$id")({
	component: DeleteCar,
})

function DeleteCar() {
	const { id } = Route.useParams()
	const navigate = useNavigate()
	const { car, loading: loadingCar } = useCar(id)
	const { deleteCar, loading: deleting } = useDeleteCar()

	async function handleDelete() {
		try {
			await deleteCar(id)

			toaster.create({
				title: "Carro excluído com sucesso!",
				type: "success",
				duration: 2000,
			})

			navigate({ to: "/" })
		} catch (error) {
			toaster.create({
				title: "Erro ao excluir carro",
				description: error instanceof Error ? error.message : "Erro desconhecido",
				type: "error",
				duration: 3000,
			})
		}
	}

	if (loadingCar) {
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
							<Button colorScheme="red" flex={1} onClick={handleDelete} loading={deleting}>
								Excluir
							</Button>
							<Button
								variant="outline"
								flex={1}
								onClick={() => navigate({ to: "/" })}
								disabled={deleting}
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
