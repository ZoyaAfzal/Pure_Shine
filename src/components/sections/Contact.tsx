import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().email("Enter a valid email"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().trim().min(10, "Tell us more..."),
});

export function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 grid gap-16 lg:grid-cols-2">
        <div>
          <SectionLabel>Contact us</SectionLabel>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-semibold text-ink">
            Have questions? <span className="italic text-brand-600">Let's chat.</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Whether you have a specific request or just want to learn more about 
            how we can help keep your home sparkling, we're here to assist.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-4 text-ink">
              <Mail className="h-6 w-6 text-brand-600" />
              <span>hello@pureshine.com</span>
            </div>
            <div className="flex items-center gap-4 text-ink">
              <Phone className="h-6 w-6 text-brand-600" />
              <span>(555) 987-6543</span>
            </div>
            <div className="flex items-center gap-4 text-ink">
              <MapPin className="h-6 w-6 text-brand-600" />
              <span>123 Clean St, Shine City, SC 90210</span>
            </div>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-brand-100 p-8 sm:p-10 shadow-sm bg-brand-50/30"
          onSubmit={handleSubmit((data) => console.log(data))}
        >
          <div className="grid gap-5">
            <Input placeholder="Your Name" {...register("name")} />
            {errors.name && <p className="text-xs text-destructive">{errors.name.message as string}</p>}
            
            <Input type="email" placeholder="Email Address" {...register("email")} />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message as string}</p>}
            
            <Input placeholder="Subject" {...register("subject")} />
            {errors.subject && <p className="text-xs text-destructive">{errors.subject.message as string}</p>}
            
            <Textarea rows={4} placeholder="Your Message" {...register("message")} />
            {errors.message && <p className="text-xs text-destructive">{errors.message.message as string}</p>}
            
            <button className="w-full rounded-full bg-brand-600 py-4 text-sm font-medium text-white hover:bg-brand-700 transition-colors">
              Send Message
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
