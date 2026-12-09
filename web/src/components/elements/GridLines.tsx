import styles from "./GridLines.module.css"

export function GridLines() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.grid}>
        <div />
        <div />
        <div />
        <div />
      </div>
    </div>
  )
}
