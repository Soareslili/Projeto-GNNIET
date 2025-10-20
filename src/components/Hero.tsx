
import sneakerHero from "../assets/Tenis.png";
import leavesDecoration from "../assets/Flor.png";

const Hero = () => {
    return (
        <section className="min-h-screen relative overflow-hidden flex items-center">
            {/* Decorative leaves - bottom right */}
            <img
                src={leavesDecoration}
                alt=""
                className="absolute -bottom-22 -right-18 w-145 h-145 object-contain opacity-60 pointer-events-none"
            />


            <div className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left Content */}
                <div className="space-y-8 fade-in-up">
                    <div className="space-y-2">
                        <p className="text-foreground/60 text-sm tracking-widest uppercase">
                            To step anywhere, travel this rich color and design
                        </p>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none">
                            <span className="text-gradient glow-gold">SHITIONCCLAID</span>
                            <br />
                            <span className="text-gradient glow-gold">SUCISH F TUNCT</span>
                        </h1>
                    </div>

                    <p className="text-foreground/70 max-w-md leading-relaxed">
                        Lorem ipsum, Loc pulvinar pretia justo duis mie lacinia orbi lacus est enim non posuere elit posse sagittis cursus sem vero interdum, et elit lectidunt justo vitae elit et lorem.
                    </p>

                    <div className="flex gap-4">
                        <button
                            className="bg-primary hover:bg-primary/90 text-background cursor-pointer font-medium tracking-wider py-2 px-9 rounded-full shadow-lg hover:shadow-xl transition-all"
                        >
                            I'M INTERESTED
                        </button>
                        <button
                            className="bg-primary border-primary/30 cursor-pointer hover:bg-primary/10 text-white font-medium tracking-wider px-8 rounded-full"
                        >
                            DISCOVER
                        </button>
                    </div>

                    {/* Progress bar */}
                    <div className="space-y-3 pt-8">
                        <div className="flex items-center justify-between text-xs tracking-widest">
                            <span className="text-foreground/50">SALES</span>
                            <span className="text-primary">87%</span>
                        </div>
                        <div className="h-1 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-primary to-accent w-[87%] rounded-full shadow-glow"></div>
                        </div>
                    </div>

                    {/* Additional info */}
                    <div className="grid grid-cols-2 gap-6 pt-4 text-sm">
                        <div className="space-y-1">
                            <p className="text-foreground/50 text-xs tracking-widest uppercase">Dimensions</p>
                            <p className="text-foreground font-medium flex items-center gap-2">
                                <span className="w-2 h-2 bg-primary rounded-full"></span>
                                Dimensions selected
                            </p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-foreground/50 text-xs tracking-widest uppercase">Model GNB 20XX GNNIET</p>
                            <p className="text-foreground font-medium">Unique Design</p>
                        </div>
                    </div>
                </div>

                {/* Right Content - Sneaker */}
                <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-transparent to-transparent blur-3xl"></div>

                    <img
                        src={sneakerHero}
                        alt="GNNIET Limited Edition Premium Sneaker with floral design"
                        className="w-full max-w-2xl object-contain relative z-10 sneaker-tilt"
                    />
                </div>
            </div>

            {/* Background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-muted/30 -z-10"></div>
        </section>
    );
};

export default Hero;
