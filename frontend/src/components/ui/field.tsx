import { Field as ChakraField } from "@chakra-ui/react"
import { forwardRef } from "react"

interface FieldProps {
	label: string
	required?: boolean
	children: React.ReactNode
}

export const Field = forwardRef<HTMLDivElement, FieldProps>((props, ref) => {
	const { label, required, children, ...rest } = props
	return (
		<ChakraField.Root ref={ref} {...rest}>
			<ChakraField.Label>
				{label}
				{required && (
					<span style={{ color: "red", marginLeft: "0.25rem" }}>*</span>
				)}
			</ChakraField.Label>
			{children}
		</ChakraField.Root>
	)
})

Field.displayName = "Field"
