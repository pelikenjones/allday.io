"use client"

import { type FormEvent, useState } from "react"
import { Button } from "@/components/elements/Button"
import styles from "./ContactForm.module.css"

type Status = "idle" | "sending" | "sent" | "failed"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  // Netlify Forms picks up posts to the static copy in public/__forms.html
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = Array.from(new FormData(form), ([name, value]) => [
      name,
      String(value),
    ])

    setStatus("sending")
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(fields).toString(),
      })
      if (!response.ok) throw new Error(String(response.status))
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <form name="contact" className={styles.form} onSubmit={submit}>
      <input type="hidden" name="bot-field" />
      <input type="hidden" name="form-name" value="contact" />
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input className={styles.input} type="text" name="name" id="name" />
      </div>
      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input className={styles.input} type="text" name="email" id="email" />
      </div>
      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea
          className={styles.input}
          name="message"
          id="message"
          rows={6}
        />
      </div>
      <Button type="submit">Send Message</Button>
      <p role="status" className={styles.status}>
        {status === "sent" && "Thanks, your message has been sent."}
        {status === "failed" &&
          "Sorry, that didn't go through. Please try again."}
      </p>
    </form>
  )
}
