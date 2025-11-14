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
	Spinner,
	Stack,
	Text,
	VStack,
} from "@chakra-ui/react"
import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { LuCar } from "react-icons/lu"
import { useCars } from "@/http/use-cars"

export const Route = createFileRoute("/")({
	component: CarGarageHome,
})

function CarGarageHome() {
	const navigate = useNavigate()
	const { cars, loading, error } = useCars()

	if (loading) {
		return (
			<Box p={8} textAlign="center">
				<Spinner size="xl" color="teal.500" />
				<Text mt={4}>Carregando carros...</Text>
			</Box>
		)
	}

	if (error) {
		return (
			<Box p={8} textAlign="center">
				<Text color="red.500" fontSize="lg">
					{error}
				</Text>
				<Button mt={4} onClick={() => window.location.reload()}>
					Tentar novamente
				</Button>
			</Box>
		)
	}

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
