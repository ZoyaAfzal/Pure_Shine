import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  phone: z.string().trim().min(6, "Phone is required").max(30),
  service: z.string().min(1, "Choose a service"),
  message: z.string().trim().min(10, "Tell us a bit more (10+ chars)").max(1000),
});

type FormData = z.infer<typeof schema>;

const SERVICES = [
  "Standard Home Cleaning",
  "Deep Cleaning",
  "Move-In / Move-Out",
  "Eco-Friendly Clean",
  "Kitchen & Bath Focus",
  "Post-Construction",
];

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", service: "", message: "" },
  });

  const serviceValue = watch("service");

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
  };

  return (
    <section id="book" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative hidden lg:block">
          <img
            src="https://images.pexels.com/photos/6196691/pexels-photo-6196691.jpeg?auto=format&fit=crop&w=900&q=80"
            alt="Clean modern bathroom"
            className="sticky top-28 aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
          />
        </div>

        <motion.div
          key={shakeKey}
          animate={Object.keys(errors).length ? { x: [-8, 8, -6, 6, -3, 3, 0] } : {}}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-border bg-card p-8 sm:p-10 shadow-sm"
        >
          <SectionLabel>Get started</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.05]">
            Book your <span className="italic text-brand-600">cleaning.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Fill out the form and choose your service. We'll get back to you 
            within 24 hours with a personalized quote.
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 flex flex-col items-center rounded-2xl bg-brand-50 p-10 text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 220 }}
                  className="grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-white"
                >
                  <Check className="h-6 w-6" />
                </motion.span>
                <h3 className="mt-5 font-display text-2xl font-semibold">
                  We'll be in touch soon!
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-sm">
                  Thanks for reaching out — a PureShine cleaning expert will reply within
                  one business day.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit(onSubmit, () => setShakeKey((k) => k + 1))}
                className="mt-8 space-y-5"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Name" error={errors.name?.message}>
                    <Input placeholder="Jane Doe" {...register("name")} />
                  </Field>
                  <Field label="Email" error={errors.email?.message}>
                    <Input type="email" placeholder="jane@email.com" {...register("email")} />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Phone" error={errors.phone?.message}>
                    <Input placeholder="(555) 123-4567" {...register("phone")} />
                  </Field>
                  <Field label="Service" error={errors.service?.message}>
                    <Select
                      value={serviceValue}
                      onValueChange={(v) => setValue("service", v, { shouldValidate: true })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICES.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <Field label="Message" error={errors.message?.message}>
                  <Textarea
                    rows={5}
                    placeholder="Tell us about your space and goals…"
                    {...register("message")}
                  />
                </Field>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.01] active:scale-[0.98] disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    "Submit request"
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium tracking-widest uppercase text-muted-foreground">
        {label}
      </span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
