import farmerImage from '../assets/images/farmer.png';
import heroImage from '../assets/images/hero.png';

const Story = () => {
    return (
        <div>
            {/* Hero Header */}
            <div className="relative bg-coffee-900 py-24 px-4 sm:px-6 lg:px-8 text-center text-white">
                <div className="absolute inset-0 overflow-hidden opacity-30">
                    <img src={heroImage} alt="Coffee farm background" className="w-full h-full object-cover" />
                </div>
                <div className="relative max-w-3xl mx-auto">
                    <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Our Roots</h1>
                    <p className="text-xl text-coffee-100 leading-relaxed">
                        We are more than a store. We are a collective of farmers, roasters, and coffee lovers dedicated to honoring the craft.
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                {/* Section 1: The Farmer */}
                <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
                    <div className="md:w-1/2">
                        <img
                            src={farmerImage}
                            alt="Elena Rodriguez, Head Farmer"
                            className="rounded-2xl shadow-xl w-full"
                        />
                    </div>
                    <div className="md:w-1/2 space-y-6">
                        <h2 className="font-display text-3xl font-bold text-coffee-900">Cultivating with Care</h2>
                        <p className="text-coffee-700 leading-relaxed">
                            At Coffee Garden, we believe that great coffee starts with great people. Our partnership with the Santa Maria Estate in Colombia is built on a decade of trust. We pay 20% above Fair Trade minimums to ensure our farmers can invest in their land and their families.
                        </p>
                        <p className="text-coffee-700 leading-relaxed">
                            "When you treat the land with respect, it rewards you with abundance," says Elena Rodriguez, our Head of Cultivation. This philosophy guides every seed we plant and every cherry we harvest.
                        </p>
                    </div>
                </div>

                {/* Section 2: Sustainability */}
                <div className="bg-stone-100 rounded-3xl p-12 text-center md:text-left">
                    <div className="md:flex items-center gap-12">
                        <div className="md:w-2/3 space-y-6">
                            <h2 className="font-display text-3xl font-bold text-coffee-900">Sustainability at Heart</h2>
                            <p className="text-coffee-700 leading-relaxed">
                                We are committed to specific sustainable practices:
                            </p>
                            <ul className="list-disc list-inside space-y-2 text-coffee-800 font-medium">
                                <li>Shade-grown coffee to preserve biodiversity.</li>
                                <li>Water recirculation systems to reduce waste.</li>
                                <li>Organic composting of cherry pulp.</li>
                                <li>Fully biodegradable packaging.</li>
                            </ul>
                        </div>
                        <div className="md:w-1/3 mt-8 md:mt-0 flex justify-center">
                            <div className="w-40 h-40 bg-green-earth rounded-full flex items-center justify-center text-white font-display text-2xl font-bold p-4 text-center">
                                100%<br />Carbon<br />Neutral
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Story;
