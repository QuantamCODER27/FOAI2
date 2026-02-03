import { motion } from 'framer-motion';
import { MapPin, Sprout, Truck, Coffee, Sun } from 'lucide-react';
import farmerImage from '../assets/images/farmer.png';
import beansImage from '../assets/images/beans.png';
import brewerImage from '../assets/images/brewer.png';

const steps = [
    {
        id: 1,
        title: 'The Origin',
        description: 'It begins in the high-altitude regions of Colombia, Ethiopia, and Sumatra. Rich volcanic soil and perfect microclimates provide the foundation for excellence.',
        icon: MapPin,
        image: farmerImage,
        color: 'bg-green-700',
    },
    {
        id: 2,
        title: 'The Harvest',
        description: 'Our farmers hand-pick only the ripest red cherries. This selective harvesting ensures natural sweetness and eliminates defects before they even leave the branch.',
        icon: Sprout,
        image: farmerImage, // Reusing for now, ideally harvest specific
        color: 'bg-green-600',
    },
    {
        id: 3,
        title: 'Processing',
        description: 'The cherries are processed using the washed method to highlight clarity, or natural method for fruit-forward complexity. They are dried on raised beds under the sun.',
        icon: Sun,
        image: beansImage, // Reusing beans
        color: 'bg-yellow-600',
    },
    {
        id: 4,
        title: 'Roasting',
        description: 'We roast in small batches to bring out the unique character of each bean. Whether light or dark, our goal is to honor the hard work of the farmer.',
        icon: Coffee,
        image: beansImage,
        color: 'bg-coffee-700',
    },
    {
        id: 5,
        title: 'The Brew',
        description: 'The final step is in your hands. We provide the tools and knowledge to extract the perfect cup, completing the journey from seed to sip.',
        icon: Truck, // Symbolizing delivery/end
        image: brewerImage,
        color: 'bg-coffee-900',
    },
];

const JourneyStep = ({ step, index }) => {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className={`flex flex-col md:flex-row items-center gap-12 mb-24 relative ${isEven ? '' : 'md:flex-row-reverse'}`}
        >
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-stone-200 -translate-x-1/2 -z-10" />

            {/* Content */}
            <div className={`md:w-1/2 ${isEven ? 'md:text-right' : 'md:text-left'} bg-white p-8 rounded-2xl shadow-sm z-10`}>
                <div className={`inline-flex p-3 rounded-full text-white mb-4 ${step.color} ${isEven ? 'ml-auto' : 'mr-auto'}`}>
                    <step.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-3xl font-bold text-coffee-900 mb-4">{step.title}</h3>
                <p className="text-coffee-600 leading-relaxed text-lg">{step.description}</p>
            </div>

            {/* Timeline Node (Desktop) */}
            <div className={`hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-4 border-white ${step.color} items-center justify-center text-white z-20 shadow-md`}>
                <span className="font-bold">{step.id}</span>
            </div>

            {/* Image */}
            <div className="md:w-1/2">
                <div className={`relative rounded-2xl overflow-hidden shadow-xl aspect-video transform ${isEven ? 'md:-rotate-3' : 'md:rotate-3'} transition-transform hover:rotate-0 duration-500`}>
                    <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                    <div className={`absolute inset-0 mix-blend-multiply opacity-20 ${step.color}`}></div>
                </div>
            </div>
        </motion.div>
    );
};

const Journey = () => {
    return (
        <div className="bg-stone-50 min-h-screen">
            <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="font-display text-5xl font-bold text-coffee-900 mb-6">The Coffee Journey</h1>
                        <p className="text-xl text-coffee-600">
                            Every cup tells a story. From the misty mountains to your morning ritual, discover the path your coffee takes.
                        </p>
                    </motion.div>
                </div>

                <div className="relative">
                    {steps.map((step, index) => (
                        <JourneyStep key={step.id} step={step} index={index} />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <h3 className="font-display text-2xl font-bold text-coffee-800 mb-4">Ready to taste the result?</h3>
                    <a href="/shop" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-coffee-600 hover:bg-coffee-700 md:py-4 md:text-lg md:px-10">
                        Shop Now
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Journey;
