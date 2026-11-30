import type { BottomTabBarProps } from "@react-navigation/bottom-tabs"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { Box, PressableBox, Text } from "@core-components"

import { Icon } from "../Icon"
import type { IconNames } from "../Icon/IconRegistry"

import { TabBadge } from "./components/TabBadge"

type TabBarIconMap = {
	[key: string]: {
		iconUnfocus: IconNames
		iconFocus: IconNames
		label: string
	}
}

const tabBarIconMap: TabBarIconMap = {
	home: {
		iconFocus: "homeFill",
		iconUnfocus: "home",
		label: "Início",
	},
	orders: {
		iconFocus: "orderFill",
		iconUnfocus: "order",
		label: "Pedidos",
	},
	cart: {
		iconFocus: "cartFill",
		iconUnfocus: "cart",
		label: "Carrinho",
	},
	profile: {
		iconFocus: "profileFill",
		iconUnfocus: "profile",
		label: "Perfil",
	},
}

export function TabBar({ navigation, state, descriptors }: BottomTabBarProps) {
	const { bottom } = useSafeAreaInsets()

	return (
		<Box
			backgroundColor="background"
			height={50}
			paddingHorizontal="s16"
			style={{ marginBottom: bottom, marginTop: -20 }}
		>
			<Box
				borderRadius="rounded"
				flex={1}
				borderWidth={1}
				borderColor="gray2"
				flexDirection="row"
				alignItems="center"
				justifyContent="space-evenly"
				backgroundColor="gray5"
			>
				{state.routes.map((route, index) => {
					if (!tabBarIconMap[route.name]) {
						return null
					}
					const isFocused = state.index === index
					const { iconFocus, iconUnfocus, label } = tabBarIconMap[route.name]

					const tabBadgeNumber = descriptors[route.key].options.tabBarBadge

					function onPress() {
						const event = navigation.emit({
							type: "tabPress",
							target: route.key,
							canPreventDefault: true,
						})

						if (!isFocused && !event.defaultPrevented) {
							navigation.navigate(route.name)
						}
					}

					return (
						<PressableBox key={route.key} alignItems="center" onPress={onPress}>
							<TabBadge number={tabBadgeNumber} screenName={route.name} />
							<Icon name={isFocused ? iconFocus : iconUnfocus} color="primary" />
							<Text variant="tabBar">{label}</Text>
						</PressableBox>
					)
				})}
			</Box>
		</Box>
	)
}
