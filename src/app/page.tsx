import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { InterestLink } from "@/components/interest-link";
import type { Interest } from "@/lib/interests";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Header from "@/components/header";

const findImage = (id: string) => PlaceHolderImages.find((p) => p.id === id);

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

export default function Home() {
  const heroImage = findImage("hero-1");
  const aboutUsImage = findImage("about-us-1");
  const contactImage = findImage("contact-1");

  const services: {
    title: string;
    description: string;
    cta: string;
    interest: Interest;
    image: ReturnType<typeof findImage>;
  }[] = [
    {
      title: "Music Classes",
      description: "Personal lessons built around the music you want to play, with the theory to back it up.",
      cta: "Ask about lessons",
      interest: "Music lessons",
      image: findImage("service-teaching-1"),
    },
    {
      title: "Instruments",
      description: "New and vintage instruments. Tell us how you play and we'll help you choose.",
      cta: "Find an instrument",
      interest: "Buying an instrument",
      image: findImage("service-selling-1"),
    },
    {
      title: "Jazz Library",
      description: "Recordings to study, borrow ideas from and get lost in.",
      cta: "Ask about the library",
      interest: "Jazz library",
      image: findImage("service-library-1"),
    },
    {
      title: "Studio Consulting",
      description: "Practical advice on acoustics, equipment, recording and production, for a spare bedroom or a full studio.",
      cta: "Plan your studio",
      interest: "Studio consulting",
      image: findImage("service-consulting-1"),
    },
  ];

  // Founder portraits show automatically once imageUrl is set in placeholder-images.json.
  const founders = [
    { name: "Melvin Ranjan", role: "Co-Founder", bio: "", image: findImage("founder-1") },
    { name: "Prassannaa Sukumar", role: "Co-Founder", bio: "", image: findImage("founder-2") },
  ];

  const lessonSteps = [
    {
      title: "Tell us your goals",
      description: "Send us a note about the music you love, what you'd like to play, and how much you've played so far, if at all.",
    },
    {
      title: "Meet your teacher",
      description: "We'll introduce you to a teacher who suits your instrument and your goals, and find a time that works.",
    },
    {
      title: "Start playing",
      description: "Your lessons are shaped around the music you chose, with the theory that helps you play it.",
    },
  ];

  return (
    <div className="flex min-h-[100dvh] flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section id="home" className="on-dark relative flex min-h-[640px] h-[100svh] max-h-[960px] items-end overflow-hidden bg-background text-foreground">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              fill
              sizes="100vw"
              className="object-cover object-[60%_center]"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/40 lg:bg-gradient-to-r lg:from-background lg:via-background/65 lg:to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 lg:px-10 lg:pb-24">
            <h1 className="max-w-3xl font-headline text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
              <span className="block">Learn it.{" "}</span>
              <span className="block">Play it.{" "}</span>
              <span className="block">Record it.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-foreground/85 sm:text-xl">
              Lessons, instruments, a jazz library and studio advice, all in one place.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild className="h-12 px-8 text-base font-bold">
                <a href="#contact">Get in Touch</a>
              </Button>
              <Button asChild variant="outline" className="h-12 border-foreground/50 bg-transparent px-8 text-base font-bold hover:bg-foreground hover:text-background">
                <a href="#services">Explore Services</a>
              </Button>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-20 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
            {aboutUsImage && (
              <div className="relative aspect-[4/3] overflow-hidden rounded lg:col-span-7 lg:aspect-auto lg:min-h-[600px]">
                <Image
                  src={aboutUsImage.imageUrl}
                  alt={aboutUsImage.description}
                  data-ai-hint={aboutUsImage.imageHint}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-col justify-center lg:col-span-5">
              <h2 className="font-headline text-4xl font-medium tracking-tight sm:text-5xl">Musicians first</h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                MADJO is built on a simple idea: learning, buying and recording music should happen in one place, with people who understand all three. Come to us for a first lesson, a better instrument or a room that finally sounds right.
              </p>
              <h3 className="mt-12 font-headline text-2xl font-medium">Meet the Founders</h3>
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {founders.map((founder) => (
                  <li key={founder.name} className="flex items-center gap-5 py-5">
                    <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary font-headline text-xl text-secondary-foreground">
                      {founder.image?.imageUrl ? (
                        <Image
                          src={founder.image.imageUrl}
                          alt={`Portrait of ${founder.name}`}
                          data-ai-hint={founder.image.imageHint}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      ) : (
                        <span aria-hidden="true">{initials(founder.name)}</span>
                      )}
                    </div>
                    <div>
                      <p className="font-headline text-xl font-medium">{founder.name}</p>
                      <p className="text-accent">{founder.role}</p>
                      {founder.bio && <p className="mt-1 text-muted-foreground">{founder.bio}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="on-dark bg-background py-20 text-foreground lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-8">
              <h2 className="font-headline text-4xl font-medium tracking-tight sm:text-5xl">What we can help you with</h2>
              <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">
                Start with one, or bring us the whole project.
              </p>
            </div>
            <div className="mt-12 grid gap-x-8 gap-y-10 md:mt-14 md:grid-cols-2 md:gap-y-14">
              {services.map((service) => (
                <article key={service.title} className="group grid grid-cols-[6.5rem_1fr] items-start gap-5 md:block">
                  {service.image && (
                    <div className="relative aspect-[4/5] overflow-hidden rounded bg-card md:aspect-[3/2]">
                      <Image
                        src={service.image.imageUrl}
                        alt={service.image.description}
                        data-ai-hint={service.image.imageHint}
                        fill
                        sizes="(min-width: 768px) 50vw, 160px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-headline text-2xl font-medium md:mt-6 md:text-3xl">{service.title}</h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground md:mt-3 md:text-lg">{service.description}</p>
                    <InterestLink
                      interest={service.interest}
                      className="mt-3 inline-block py-1 font-bold text-accent underline decoration-accent/40 underline-offset-8 transition-colors hover:decoration-accent md:mt-5"
                    >
                      {service.cta}
                    </InterestLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How lessons work */}
        <section id="lessons" className="py-20 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
            <div className="lg:col-span-5">
              <h2 className="font-headline text-4xl font-medium tracking-tight sm:text-5xl">How lessons work</h2>
              <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">
                From first message to first lesson in three steps.
              </p>
              <Button asChild className="mt-8 h-12 px-8 text-base font-bold">
                <InterestLink interest="Music lessons">Ask About Lessons</InterestLink>
              </Button>
            </div>
            <ol className="divide-y divide-border border-y border-border lg:col-span-7">
              {lessonSteps.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[3rem_1fr] gap-x-4 py-8 sm:grid-cols-[5rem_1fr] sm:py-10">
                  <span aria-hidden="true" className="font-headline text-4xl leading-none text-accent sm:text-5xl">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-headline text-2xl font-medium sm:text-3xl">{step.title}</h3>
                    <p className="mt-3 max-w-lg text-lg leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="on-dark grid bg-background text-foreground lg:grid-cols-2">
          {contactImage && (
            <div className="relative min-h-[320px]">
              <Image
                src={contactImage.imageUrl}
                alt={contactImage.description}
                data-ai-hint={contactImage.imageHint}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className="px-6 py-20 lg:px-16 lg:py-28">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl font-medium tracking-tight sm:text-5xl">Tell us what you&rsquo;re working on</h2>
              <p className="mb-10 mt-5 text-lg leading-relaxed text-muted-foreground">
                A first lesson, a particular guitar, a room with too much echo. Send us a few lines and we&rsquo;ll get back to you.
              </p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="on-dark border-t border-border bg-background text-foreground">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between lg:px-10">
          <div>
            <Image src="/images/logo-light.png" width={297} height={84} alt="MADJO, The Music Nexus" className="h-auto w-[150px]" />
            <p className="mt-4 text-sm text-muted-foreground">&copy; {new Date().getFullYear()} MADJO. All rights reserved.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-muted-foreground">
            <a href="#about" className="underline-offset-4 hover:text-foreground hover:underline">About</a>
            <a href="#services" className="underline-offset-4 hover:text-foreground hover:underline">Services</a>
            <a href="#lessons" className="underline-offset-4 hover:text-foreground hover:underline">Lessons</a>
            <a href="#contact" className="underline-offset-4 hover:text-foreground hover:underline">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
