import Image from "next/image";

// You'll need to add these product images to your media/images folder
import TradicionalImg from "@/media/images/Original_Pronta.png";
import MatchaImg from "@/media/images/Matcha_Pronta.png";
import CanelaImg from "@/media/images/Canela_Pronta.png";

const products = [
	{
		name: "Tradicional",
		image: TradicionalImg,
		alt: "Maçã tradicional caramelizada",
	},
	{
		name: "Matcha",
		image: MatchaImg,
		alt: "Maçã com cobertura de matcha",
	},
	{
		name: "Canela",
		image: CanelaImg,
		alt: "Maçã com cobertura de canela",
	},
];

export default function Products() {
	return (
		<section id="produtos" className="w-full bg-[#FEF7D5] px-4 sm:px-6 lg:px-8">
			<div className="mx-auto max-w-6xl">
				{/* Red Header Section - Pill shaped */}
				<div className="bg-[#b4181d] mt-8 rounded-full mb-6 sm:mb-8 relative overflow-hidden">
					<div className="px-8 sm:px-12 py-4 sm:py-5 flex items-center justify-center">
						<div className="relative flex items-center">
							{/* Left decorative line */}
							<div className="w-16 sm:w-24 md:w-32 h-px bg-[#fef7d5]/70 mr-6 sm:mr-8"></div>

							<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#fef7d5] text-center font-display whitespace-nowrap">
								Produtos
							</h2>

							{/* Right decorative line */}
							<div className="w-16 sm:w-24 md:w-32 h-px bg-[#fef7d5]/70 ml-6 sm:ml-8"></div>
						</div>
					</div>
				</div>

				{/* Products Grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pb-12 sm:pb-16 lg:pb-20">
					{products.map((product, index) => (
						<div key={index} className="flex flex-col items-center max-w-xs mx-auto w-full">
							{/* Product Image Card */}
							<div className="bg-white rounded-3xl shadow-sm overflow-hidden mb-2 sm:mb-3 w-full">
								<div className="aspect-square relative">
									<Image
										src={product.image}
										alt={product.alt}
										fill
										className="object-cover"
									/>
								</div>
							</div>

							{/* Product Name */}
							<h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#b4181d] text-center font-display">
								{product.name}
							</h3>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
