import { Link } from 'react-router-dom';
import { ArrowRight, Map } from 'lucide-react';
import Button from '../components/ui/Button';

// Assets
import heroImage from '../assets/images/hero.png';
import farmerImage from '../assets/images/farmer.png';
import beansImage from '../assets/images/beans.png';
import brewerImage from '../assets/images/brewer.png';

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroImage}
                        alt="Misty coffee plantation"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 w-full h-full" />
                </div>

                <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto space-y-6">
                    <span className="text-coffee-100 tracking-[0.2em] font-medium text-sm md:text-base uppercase animate-fade-in-up">
                        Directly from the Source
                    </span>
                    <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight drop-shadow-lg">
                        Taste the Earth's <br /> Deepest Secrets.
                    </h1>
                    <p className="text-lg md:text-xl text-coffee-50 max-w-2xl mx-auto drop-shadow-md">
                        Sustainably grown, ethically sourced coffee that connects you to the hands that nurtured it.
                    </p>
                    <div className="pt-8">
                        <Link to="/shop">
                            <Button size="lg" className="bg-coffee-500 hover:bg-coffee-600 text-white shadow-lg shadow-coffee-900/20">
                                Explore Our Harvest
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-24 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="font-display text-4xl font-bold text-coffee-900 mb-4">Curated for Connoisseurs</h2>
                        <p className="text-coffee-600">Everything you need to brew the perfect cup, from the bean to the bloom.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Beans */}
                        <div className="group relative overflow-hidden rounded-2xl h-[500px]">
                            <img
                                src={beansImage}
                                alt="Roasted coffee beans"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                            <div className="absolute bottom-0 left-0 p-8 text-white w-full">
                                <h3 className="font-display text-3xl font-bold mb-2">Single Origin Beans</h3>
                                <p className="text-coffee-100 mb-6 max-w-md">Discover distinct flavor profiles from the world's most renowned coffee regions.</p>
                                <Link to="/shop?category=beans" className="inline-flex items-center font-medium hover:underline">
                                    Shop Beans <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </div>
                        </div>

                        {/* Brewers & Accessories */}
                        <div className="grid grid-rows-2 gap-8 h-[500px]">
                            <div className="group relative overflow-hidden rounded-2xl">
                                <img
                                    src={brewerImage}
                                    alt="Coffee brewers"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/40 hover:bg-black/50 transition-colors" />
                                <div className="absolute bottom-0 left-0 p-8 text-white">
                                    <h3 className="font-display text-2xl font-bold mb-1">Brewers</h3>
                                    <Link to="/shop?category=brewers" className="inline-flex items-center text-sm font-medium hover:underline">
                                        View Collection <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </div>
                            </div>
                            <div className="group relative overflow-hidden rounded-2xl bg-coffee-200 flex items-center justify-center">
                                <div className="absolute inset-0 bg-pattern opacity-10"></div>
                                <div className="text-center px-6 relative z-10 p-8">
                                    <h3 className="font-display text-3xl font-bold text-coffee-900 mb-4">The Tools of the Trade</h3>
                                    <p className="text-coffee-700 mb-6">Grinders, scales, and everything in between.</p>
                                    <Link to="/shop?category=accessories">
                                        <Button variant="outline" className="border-coffee-900 text-coffee-900 hover:bg-coffee-900 hover:text-white">
                                            Shop Accessories
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Farmer Spotlight */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="md:w-1/2 relative">
                            <div className="absolute -top-4 -left-4 w-full h-full bg-coffee-100 rounded-2xl md:translate-x-4 md:translate-y-4 -z-10" />
                            <img
                                src={farmerImage}
                                alt="Coffee farmer in field"
                                className="rounded-2xl shadow-xl w-full h-auto object-cover aspect-[4/5]"
                            />
                        </div>
                        <div className="md:w-1/2 space-y-6">
                            <span className="text-green-dark font-medium tracking-wider uppercase text-sm">Meet the Growers</span>
                            <h2 className="font-display text-4xl md:text-5xl font-bold text-coffee-900">
                                Cultivating More Than Just Coffee.
                            </h2>
                            <p className="text-lg text-coffee-600 leading-relaxed">
                                "Every bean tells a story of the soil, the rain, and the hands that picked it. We believe in honoring that story by ensuring fair wages and sustainable practices."
                            </p>
                            <div className="pt-4">
                                <p className="font-display font-bold text-xl text-coffee-800">Elena Rodriguez</p>
                                <p className="text-coffee-500">Head of Cultivation, Santa Maria Estate, Colombia</p>
                            </div>
                            <div className="pt-8">
                                <Link to="/our-story">
                                    <Button variant="secondary">
                                        Read Our Story
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Journey Teaser */}
            <section className="py-24 bg-coffee-900 text-white relative overflow-hidden">
                {/* Abstract background pattern could go here */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <Map className="h-12 w-12 mx-auto text-coffee-300 mb-6" />
                    <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Trace the Journey</h2>
                    <p className="text-xl text-coffee-200 mb-10 max-w-2xl mx-auto">
                        From the high-altitude mountains of Ethiopia to your morning mug. Explore the origin of your favorite beans on our interactive map.
                    </p>
                    <Link to="/journey">
                        <Button className="bg-cream hover:bg-white text-coffee-900">
                            Start the Journey
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
