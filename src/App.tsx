import { Icon, Text } from "@vkit/ui";

export default function App() {
	return (
		<div
			className="min-h-100 flex flex-col bg-theme-bg text-theme-text"
			data-theme="dark"
		>
			<header className="flex justify-between bg-theme-bg-elev p-1">
				<h1>e621 enhancer</h1>
				<Icon icon="settings" />
			</header>

			<main className="flex flex-1 flex-col">
				<Text localeKey="tags">tags</Text>
			</main>

			<footer className="text-theme-text-muted flex gap-1">
				<span>v2.0.0</span>
				<span>@2027</span>
			</footer>
		</div>
	);
}
