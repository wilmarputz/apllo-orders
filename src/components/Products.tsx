"use client";

import Image from "next/image";
import { useState } from "react";
import { useFadeInOnScroll } from "@/lib/useFadeInOnScroll";
import { X, FileText, AlertTriangle, Milk, Nut, Wheat } from "lucide-react";
import Modal from "@/components/ui/Modal";

const products = [
	{
		name: "The Original",
		image: "/images/Original_Pronta.png",
		alt: "APLLO Original - Caramelo Vermelho",
		description: "A nossa maçã clássica com caramelo vermelho tradicional, uma experiência única e irresistível.",
		allergens: [
			"Pode conter traços de frutos de casca rija, leite e soja",
			"Contém corante E129 que pode ter um efeito adverso na atenção e actividade das crianças"
		],
		ingredients: "Maçã, açúcar, água, vinagre de maçã, corante alimentar vermelho (E129)"
	},
	{
		name: "Velvet Matcha",
		image: "/images/Matcha_Pronta.png",
		alt: "APLLO Matcha - Sabor japonês autêntico",
		description: "Maçã caramelizada com autêntico chá matcha em pó, trazendo o sabor único e sofisticado do Japão.",
		allergens: [
			"Pode conter traços de frutos de casca rija, leite e soja",
			"Contém corante E129 que pode ter um efeito adverso na atenção e actividade das crianças"
		],
		ingredients: "Maçã, açúcar, água, vinagre de maçã, corante alimentar vermelho (E129), chá matcha em pó"
	},
	{
		name: "Iced Cinnamon",
		image: "/images/Canela_Pronta.png",
		alt: "APLLO Canela Passion - Canela aromática",
		description: "Maçã caramelizada com canela em pó aromática, criando uma combinação perfeita e reconfortante.",
		allergens: [
			"Pode conter traços de frutos de casca rija, leite e soja",
			"Contém corante E129 que pode ter um efeito adverso na atenção e actividade das crianças"
		],
		ingredients: "Maçã, açúcar, água, vinagre de maçã, corante alimentar vermelho (E129), canela em pó"
	},
];

export default function Products() {
	const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
	const [isNutritionalTableOpen, setIsNutritionalTableOpen] = useState(false);
	const [isAllergenInfoOpen, setIsAllergenInfoOpen] = useState(false);
	const { ref, isVisible } = useFadeInOnScroll<HTMLDivElement>();

	const openProductModal = (product: typeof products[0]) => {
		setSelectedProduct(product);
	};

	const closeProductModal = () => {
		setSelectedProduct(null);
		setIsNutritionalTableOpen(false); // Close nutrition table when closing main modal
		setIsAllergenInfoOpen(false); // Close allergen info when closing main modal
	};

	const openNutritionalTable = () => {
		setIsNutritionalTableOpen(true);
	};

	const closeNutritionalTable = () => {
		setIsNutritionalTableOpen(false);
	};

	const openAllergenInfo = () => {
		setIsAllergenInfoOpen(true);
	};

	const closeAllergenInfo = () => {
		setIsAllergenInfoOpen(false);
	};

	return (
		<section
			id="produtos"
			ref={ref}
			className={`w-full bg-[#FEF7D5] px-4 sm:px-6 lg:px-8 fade-in-section${isVisible ? ' visible' : ''}`}
		>
			<div className="mx-auto max-w-6xl">
				{/* Red Header Section - Pill shaped */}
				<div className="bg-[#b4181d] mt-8 rounded-[30px] mb-6 sm:mb-8 relative overflow-hidden">
					<div className="px-8 sm:px-12 py-4 sm:py-5 flex items-center">
						<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#fef7d5] font-display whitespace-nowrap mr-6 sm:mr-8">
							Produtos
						</h2>
						{/* Right decorative line - extends to the end */}
						<div className="flex-1 h-px bg-[#fef7d5]/70"></div>
					</div>
				</div>

				{/* Products Accordion */}
				<div className="group flex max-md:flex-col justify-center gap-2 w-[90%] mx-auto pb-12 sm:pb-16 lg:pb-10">
					{products.map((product, index) => (
						<article 
							key={index}
							   className="group/article relative w-full rounded-xl overflow-hidden md:group-hover:[&:not(:hover)]:w-[20%] md:group-focus-within:[&:not(:focus-within):not(:hover)]:w-[20%] transition-all duration-700 ease-[cubic-bezier(.4,0,.2,1)] before:absolute before:inset-x-0 before:bottom-0 before:h-1/3 before:bg-gradient-to-t before:from-black/50 before:transition-opacity md:before:opacity-0 md:hover:before:opacity-100 focus-within:before:opacity-100 after:opacity-0 md:group-hover:[&:not(:hover)]:after:opacity-100 md:group-focus-within:[&:not(:focus-within):not(:hover)]:after:opacity-100 after:absolute after:inset-0 after:bg-white/30 after:backdrop-blur after:rounded-lg after:transition-all focus-within:ring focus-within:ring-[#b4181d]/30"
						>
							<button
								className="absolute inset-0 text-[#b4181d] z-10 p-6 flex flex-col justify-start focus:outline-none"
								onClick={() => openProductModal(product)}
								aria-label={`Ver detalhes do produto ${product.name}`}
							>
								<h3 className="text-lg sm:text-xl md:text-2xl font-bold font-[Nimbus]">
									{product.name}
								</h3>
							</button>
							<Image
								src={product.image}
								alt={product.alt}
								width={960}
								height={480}
								className="object-cover md:h-[420px] w-full"
							/>
						</article>
					))}
				</div>
			</div>

			{/* Product Modal */}
			{selectedProduct && (
				<Modal isOpen={!!selectedProduct} onClose={closeProductModal}>
					<div className="bg-[#fef7d5] rounded-3xl max-w-4xl w-full max-h-[90vh] md:max-h-[95vh] overflow-hidden flex flex-col">
						{/* Modal Header */}
						<div className="bg-[#b4181d] rounded-t-3xl p-4 sm:p-6 relative flex-shrink-0">
							<button
								onClick={closeProductModal}
								className="absolute top-4 right-4 p-2 rounded-full bg-[#fef7d5] text-[#b4181d] hover:bg-[#fef7d5]/90 transition-colors z-10"
							>
								<X className="w-6 h-6" />
							</button>
							<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#fef7d5] text-center font-[Nimbus] pr-12">
								{selectedProduct.name}
							</h2>
						</div>

						{/* Modal Content - Scrollable */}
						<div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
								{/* Product Image */}
								<div className="flex justify-center">
									<div className="rounded-3xl overflow-hidden max-w-sm w-full">
										<div className="aspect-square relative">
											<Image
												src={selectedProduct.image}
												alt={selectedProduct.alt}
												fill
												className="object-cover rounded-3xl"
											/>
										</div>
									</div>
								</div>

								{/* Product Information */}
								<div className="space-y-4 md:space-y-6">
									{/* Description */}
									<div>
										<h3 className="text-lg md:text-xl font-bold text-[#b4181d] mb-2 md:mb-3 font-display">
											Descrição
										</h3>
										<p className="text-gray-700 leading-relaxed text-sm md:text-base">
											{selectedProduct.description}
										</p>
									</div>

									{/* Ingredients */}
									<div>
										<h3 className="text-lg md:text-xl font-bold text-[#b4181d] mb-2 md:mb-3 font-display">
											Ingredientes
										</h3>
										<p className="text-gray-700 leading-relaxed text-sm md:text-base">
											{selectedProduct.ingredients}
										</p>
									</div>

									{/* Information Buttons - Side by side */}
									<div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
										{/* Nutritional Information Button */}
										<div>
											<h3 className="sr-only">
												Informação Nutricional
											</h3>
											<button
												onClick={openNutritionalTable}
												className="w-full rounded-lg border border-[#b4181d]/30 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-[#b4181d] hover:bg-[#b4181d]/10 transition-colors cursor-pointer"
											>
												Informação Nutricional
											</button>
										</div>

										{/* Allergens Button */}
										<div>
											<h3 className="sr-only">
												Informação Alergénica
											</h3>
											<button
												onClick={openAllergenInfo}
												className="w-full rounded-lg border border-[#b4181d]/30 px-3 md:px-4 py-2 md:py-3 text-sm md:text-base text-[#b4181d] hover:bg-[#b4181d]/10 transition-colors cursor-pointer"
											>
												Ver Informações Alergénicas
											</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</Modal>
			)}

			{/* Allergen Information Modal */}
			{isAllergenInfoOpen && selectedProduct && (
				<Modal isOpen={isAllergenInfoOpen} onClose={closeAllergenInfo}>
					<div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] md:max-h-[95vh] overflow-hidden flex flex-col shadow-2xl">
						{/* Modal Header */}
						<div className="bg-orange-500 rounded-t-3xl p-4 sm:p-6 relative flex-shrink-0">
							<button
								onClick={closeAllergenInfo}
								className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 rounded-full bg-white text-orange-500 hover:bg-gray-100 transition-all duration-200 hover:scale-110 shadow-lg z-10"
							>
								<X className="w-6 h-6" />
							</button>
							<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center font-[Nimbus] pr-12">
								Informações Alergénicas
							</h2>
						</div>

						{/* Modal Content - Scrollable */}
						<div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-10 text-center">
							<div className="space-y-8">
								{/* Product Name */}
								<div>
									<h3 className="text-2xl font-bold text-[#b4181d] font-[Nimbus]">
										{selectedProduct.name}
									</h3>
								</div>

								{/* Allergen Information */}
								<div className="space-y-6">
									<h4 className="text-xl font-bold text-orange-800">
										Informações Alergénicas
									</h4>
									
									{/* Pode conter traços de */}
									<div>
										<h5 className="text-lg font-semibold text-orange-800 mb-4">Pode conter traços de:</h5>
										<div className="space-y-3 max-w-sm mx-auto">
											<div className="text-orange-700 flex items-center gap-3 justify-center">
												<Nut className="w-5 h-5 text-orange-600" />
												<span>Frutos de casca rija</span>
											</div>
											<div className="text-orange-700 flex items-center gap-3 justify-center">
												<Milk className="w-5 h-5 text-orange-600" />
												<span>Leite</span>
											</div>
											<div className="text-orange-700 flex items-center gap-3 justify-center">
												<Wheat className="w-5 h-5 text-orange-600" />
												<span>Soja</span>
											</div>
										</div>
									</div>

									{/* Contém */}
									<div>
										<h5 className="text-lg font-semibold text-orange-800 mb-4">Contém:</h5>
										<p className="text-orange-800 font-medium bg-orange-50 rounded-lg p-4 max-w-md mx-auto border-l-4 border-orange-400">
											Corante E129 (pode ter efeito adverso na atenção e atividade das crianças)
										</p>
									</div>
								</div>

								{/* Additional Safety Note */}
								<div className="bg-gray-50 rounded-xl p-4 text-center">
									<p className="text-gray-600 text-sm">
										Para mais informações sobre alergénios ou ingredientes específicos, contacte-nos diretamente.
									</p>
								</div>
							</div>
						</div>
					</div>
				</Modal>
			)}

			{/* Nutritional Table Modal */}
			{isNutritionalTableOpen && (
				<Modal isOpen={isNutritionalTableOpen} onClose={closeNutritionalTable}>
					<div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] md:max-h-[95vh] overflow-hidden flex flex-col shadow-2xl">
						{/* Modal Header */}
						<div className="bg-[#b4181d] rounded-t-3xl p-4 sm:p-6 relative flex-shrink-0">
							<button
								onClick={closeNutritionalTable}
								className="absolute top-4 sm:top-6 right-4 sm:right-6 p-2 rounded-full bg-[#fef7d5] text-[#b4181d] hover:bg-[#fef7d5]/90 transition-all duration-200 hover:scale-110 shadow-lg z-10"
							>
								<X className="w-6 h-6" />
							</button>
							<h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#fef7d5] text-center font-[Nimbus] pr-12">
								Tabela Nutricional
							</h2>
						</div>

						{/* Modal Content - Scrollable */}
						<div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-10">
							<div className="flex justify-center">
								<div className="relative w-full max-w-lg">
									<Image
										src="/images/tabelaNutricionalApllo.png"
										alt="Tabela Nutricional APLLO - Informações completas dos produtos"
										width={380}
										height={330}
										className="w-full h-auto rounded-xl shadow-lg"
										quality={90}
									/>
								</div>
							</div>
						</div>
					</div>
				</Modal>
			)}
		</section>
	);
}
