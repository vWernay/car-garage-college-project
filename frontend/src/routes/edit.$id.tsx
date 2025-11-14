import {
	Box,
	Button,
	Card,
	createListCollection,
	Heading,
	Input,
	Portal,
	Select,
	Spinner,
	Stack,
	Text,
} from "@chakra-ui/react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useEffect, useState } from "react"
import { Field } from "@/components/ui/field"
import { toaster } from "@/components/ui/toaster"
import { useCar, useUpdateCar } from "@/http/use-cars"
import type { Car } from "@/types"

export const Route = createFileRoute("/edit/$id")({
	component: EditCar,
})

function EditCar() {
	const { id } = Route.useParams()
	const navigate = useNavigate()
	const { car, loading: loadingCar } = useCar(id)
	const { updateCar, loading: updating } = useUpdateCar()

	const [formData, setFormData] = useState({
		model: "",
		manufacturer: "",
		year: "",
		price: "",
		status: "selling" as "selling" | "sold",
		description: "",
		imageUrl: "",
	})

	useEffect(() => {
		if (car) {
			setFormData({
				model: car.model,
				manufacturer: car.manufacturer,
				year: car.year.toString(),
				price: car.price.toString(),
				status: car.status,
				description: car.description || "",
				imageUrl: car.imageUrl || "",
			})
		}
	}, [car])

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault()

		if (
			!formData.model ||
			!formData.manufacturer ||
			!formData.year ||
			!formData.price
		) {
			toaster.create({
				title: "Preencha todos os campos obrigatórios",
				type: "error",
				duration: 2000,
			})
			return
		}

		try {
			await updateCar(id, {
				model: formData.model,
				manufacturer: formData.manufacturer,
				year: Number(formData.year),
				price: Number(formData.price),
				status: formData.status,
				description: formData.description || undefined,
				imageUrl: formData.imageUrl || undefined,
			})

			toaster.create({
				title: "Carro atualizado com sucesso!",
				type: "success",
				duration: 2000,
			})

			navigate({ to: "/" })
		} catch (error) {
			toaster.create({
				title: "Erro ao atualizar carro",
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
		<Box p={8} maxW="600px" mx="auto">
			<Heading size="lg" mb={6}>
				Editar Carro
			</Heading>

			<Card.Root>
				<Card.Body>
					<form onSubmit={handleSubmit}>
						<Stack gap={4}>
							<Field label="Modelo" required>
								<Input
									value={formData.model}
									onChange={(e) =>
										setFormData({ ...formData, model: e.target.value })
									}
									placeholder="Ex: Golf GTI"
								/>
							</Field>

							<Field label="Fabricante" required>
								<Input
									value={formData.manufacturer}
									onChange={(e) =>
										setFormData({ ...formData, manufacturer: e.target.value })
									}
									placeholder="Ex: Volkswagen"
								/>
							</Field>

							<Field label="Ano" required>
								<Input
									type="number"
									value={formData.year}
									onChange={(e) =>
										setFormData({ ...formData, year: e.target.value })
									}
									placeholder="Ex: 2020"
								/>
							</Field>

							<Field label="Preço (R$)" required>
								<Input
									type="number"
									value={formData.price}
									onChange={(e) =>
										setFormData({ ...formData, price: e.target.value })
									}
									placeholder="Ex: 180000"
								/>
							</Field>

							<Select.Root
								value={[formData.status]}
								onValueChange={(e) =>
									setFormData({
										...formData,
										status: e.value[0] as Car["status"],
									})
								}
								collection={statuses}
							>
								<Select.HiddenSelect />
								<Select.Label>Status</Select.Label>
								<Select.Control>
									<Select.Trigger>
										<Select.ValueText placeholder="Selecionar status" />
									</Select.Trigger>
									<Select.IndicatorGroup>
										<Select.Indicator />
									</Select.IndicatorGroup>
								</Select.Control>
								<Portal>
									<Select.Positioner>
										<Select.Content>
											{statuses.items.map((status) => (
												<Select.Item item={status} key={status.value}>
													{status.label}
													<Select.ItemIndicator />
												</Select.Item>
											))}
										</Select.Content>
									</Select.Positioner>
								</Portal>
							</Select.Root>

							<Field label="Descrição">
								<Input
									value={formData.description}
									onChange={(e) =>
										setFormData({ ...formData, description: e.target.value })
									}
									placeholder="Ex: 2.0 TSI, DSG, 230cv"
								/>
							</Field>

							<Field label="URL da Imagem">
								<Input
									value={formData.imageUrl}
									onChange={(e) =>
										setFormData({ ...formData, imageUrl: e.target.value })
									}
									placeholder="https://exemplo.com/imagem.jpg"
								/>
							</Field>

							<Stack direction="row" gap={3} mt={4}>
								<Button type="submit" colorScheme="teal" flex={1} loading={updating}>
									Salvar
								</Button>
								<Button
									variant="outline"
									flex={1}
									onClick={() => navigate({ to: "/" })}
									disabled={updating}
								>
									Cancelar
								</Button>
							</Stack>
						</Stack>
					</form>
				</Card.Body>
			</Card.Root>
		</Box>
	)
}

const statuses = createListCollection({
	items: [
		{ label: "à venda", value: "selling" },
		{ label: "vendido", value: "sold" },
	],
})
