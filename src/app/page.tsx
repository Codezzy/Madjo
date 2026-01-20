import Image from "next/image";
import { BookOpen, Guitar, SlidersHorizontal, Music2, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Header from "@/components/header";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-1");
  const aboutUsImage = PlaceHolderImages.find(p => p.id === "about-us-1");
  const teachingImage = PlaceHolderImages.find(p => p.id === "service-teaching-1");
  const sellingImage = PlaceHolderImages.find(p => p.id === "service-selling-1");
  const consultingImage = PlaceHolderImages.find(p => p.id === "service-consulting-1");

  const services = [
    {
      icon: <BookOpen className="h-10 w-10 text-accent" />,
      title: "Expert Music Tuition",
      description: "Personalized lessons from industry professionals in a variety of instruments and music theory.",
      image: teachingImage,
    },
    {
      icon: <Guitar className="h-10 w-10 text-accent" />,
      title: "Premium Instrument Sales",
      description: "A curated selection of high-quality new and vintage instruments for discerning musicians.",
      image: sellingImage,
    },
    {
      icon: <SlidersHorizontal className="h-10 w-10 text-accent" />,
      title: "Audio Consulting Services",
      description: "Professional advice on studio setup, acoustics, recording techniques, and production.",
      image: consultingImage,
    },
  ];

  const founders = [
    {
      name: "Jane Doe",
      role: "Co-Founder & Master Luthier",
      bio: "With over 30 years of experience, Jane is the heart of our instrument sales. Her keen eye for quality and deep knowledge of luthiery ensures every instrument we sell is a masterpiece.",
      image: PlaceHolderImages.find(p => p.id === "founder-1"),
    },
    {
      name: "John Smith",
      role: "Co-Founder & Head of Education",
      bio: "A virtuoso guitarist and passionate educator, John developed our teaching curriculum. He believes that music education should be accessible and inspiring for everyone.",
      image: PlaceHolderImages.find(p => p.id === "founder-2"),
    },
  ];

  const testimonials = [
    {
      quote: "The personalized attention and expert guidance I received at Aether Audio transformed my playing. I've never felt more confident on stage.",
      author: "Alex Rivera",
      role: "Guitar Student",
      rating: 5,
    },
    {
      quote: "Finding the perfect vintage bass was a journey, and the team at Aether Audio was with me every step of the way. Their collection is unmatched.",
      author: "Samantha Bee",
      role: "Professional Bassist",
      rating: 5,
    },
    {
      quote: "The consulting service helped me optimize my home studio in ways I never thought possible. The clarity of my recordings has improved tenfold.",
      author: "Mike Chen",
      role: "Producer & Home Studio Owner",
      rating: 5,
    },
    {
      quote: "Aether Audio is more than a shop; it's a community. The workshops are fantastic, and I've met so many fellow musicians here.",
      author: "Jessica Wang",
      role: "Vocal Student",
      rating: 5,
    }
  ];

  return (
    <div className="flex flex-col min-h-[100dvh] bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="relative w-full h-[80vh] flex items-center justify-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-6 text-center">
              <div className="space-y-4">
                 <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-lg">
                  Aether Audio
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl drop-shadow-md">
                  Crafting a world of sound through teaching, sales, and expert consultation.
                </p>
              </div>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-md transition-transform duration-300 hover:scale-105">
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="w-full py-16 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">About Aether Audio</h2>
                  <p className="max-w-[600px] text-muted-foreground md:text-lg">
                    Founded on a passion for pure sound and musical craftsmanship, Aether Audio has been a cornerstone of the music community for over two decades. Our mission is to empower artists and enthusiasts alike by providing unparalleled services and a curated selection of the finest instruments. We believe in nurturing talent and fostering a lifelong love for music.
                  </p>
                </div>
              </div>
              {aboutUsImage && (
                <div className="relative h-64 w-full overflow-hidden rounded-xl shadow-lg transition-transform duration-500 hover:scale-105 md:h-96">
                   <Image
                    src={aboutUsImage.imageUrl}
                    alt={aboutUsImage.description}
                    data-ai-hint={aboutUsImage.imageHint}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>
            <div className="mt-16 md:mt-24">
              <h3 className="font-headline text-2xl font-bold tracking-tighter sm:text-3xl text-center mb-12">
                Meet the Founders
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                {founders.map((founder) => (
                  <div key={founder.name} className="flex flex-col items-center text-center">
                    {founder.image && (
                      <div className="relative h-48 w-48 mb-4 overflow-hidden rounded-full shadow-lg">
                        <Image
                          src={founder.image.imageUrl}
                          alt={`Portrait of ${founder.name}`}
                          data-ai-hint={founder.image.imageHint}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                    <h4 className="font-headline text-xl font-bold">{founder.name}</h4>
                    <p className="text-sm text-accent font-semibold">{founder.role}</p>
                    <p className="mt-2 text-muted-foreground">{founder.bio}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="w-full py-16 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Our Services</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  We offer a comprehensive range of services tailored to meet the needs of every musician.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-1 md:grid-cols-3">
              {services.map((service, index) => (
                <Card key={index} className="h-full transform transition-all duration-300 hover:scale-105 hover:shadow-xl bg-card border-border/50">
                  <CardHeader className="items-center">
                    {service.icon}
                    <CardTitle className="font-headline text-2xl pt-4">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-16 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">What Our Clients Say</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl">
                  Hear from the musicians, students, and creators who trust Aether Audio.
                </p>
              </div>
            </div>
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent>
                {testimonials.map((testimonial, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-4">
                      <Card className="h-full flex flex-col bg-background">
                        <CardContent className="flex flex-col items-center text-center justify-center p-6 space-y-4 flex-1">
                          <div className="flex">
                            {Array.from({ length: testimonial.rating }).map((_, i) => (
                              <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                            ))}
                          </div>
                          <p className="text-muted-foreground italic text-sm">"{testimonial.quote}"</p>
                          <div className="pt-2">
                            <p className="font-semibold text-sm">{testimonial.author}</p>
                            <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex"/>
              <CarouselNext className="hidden sm:flex"/>
            </Carousel>
          </div>
        </section>
        
        {/* Contact Section */}
        <section id="contact" className="w-full py-16 md:py-24 lg:py-32">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
            <div className="space-y-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl">Contact Us</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                Have a question or want to start your musical journey? Send us a message.
              </p>
            </div>
            <div className="mx-auto w-full max-w-md">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <div className="flex items-center gap-2">
          <Music2 className="h-6 w-6" />
          <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Aether Audio. All rights reserved.</p>
        </div>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <a href="#about" className="text-xs hover:underline underline-offset-4 text-muted-foreground">About</a>
          <a href="#services" className="text-xs hover:underline underline-offset-4 text-muted-foreground">Services</a>
          <a href="#testimonials" className="text-xs hover:underline underline-offset-4 text-muted-foreground">Testimonials</a>
          <a href="#contact" className="text-xs hover:underline underline-offset-4 text-muted-foreground">Contact</a>
        </nav>
      </footer>
    </div>
  );
}
