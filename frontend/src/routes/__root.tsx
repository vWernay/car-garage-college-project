import { Container, Flex } from "@chakra-ui/react"
import { TanStackDevtools } from "@tanstack/react-devtools"
import { createRootRoute, Outlet } from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"
import Footer from "@/components/footer"
import Header from "@/components/header"

export const Route = createRootRoute({
	component: () => (
		<>
			<Flex direction="column" minHeight="100vh">
				<Header />
				<Container as="main" fluid padding={0} flex="1">
					<Outlet />
				</Container>
				<Footer />
			</Flex>
			<TanStackDevtools
				config={{
					position: "bottom-right",
				}}
				plugins={[
					{
						name: "Tanstack Router",
						render: <TanStackRouterDevtoolsPanel />,
					},
				]}
			/>
		</>
	),
})
