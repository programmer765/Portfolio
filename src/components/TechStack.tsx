
import { techStack, categories } from "@/data/techStack";

const TechStack = () => {
  return (
    <section id='techStack' className="scroll-mt-20 py-8 bg-gray-100 pb-12">
      <div className="">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Tech Stack
        </h2>
        
        <div className="space-y-12 px-4 max-w-6xl mx-auto">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="text-xl font-semibold text-accent mb-6 text-center">
                {category}
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
                {techStack
                  .filter((tech) => tech.category === category)
                  .map((tech) => {
                    const IconComponent = tech.icon;
                    return (
                      <div
                        key={tech.name}
                        className="flex flex-col items-center text-gray-500 p-3 sm:p-6 bg-white rounded-lg border border-gray-200 
                        hover:shadow-lg hover:cursor-default hover:text-black transition-shadow duration-200"
                      >
                        <IconComponent className="mb-3" />
                        <span className="text-sm font-medium transition-colors duration-200">
                          {tech.name}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack