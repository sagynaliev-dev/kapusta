// Иконки (120 px) по нейтральному ключу. Ключ приходит из таблицы полем icon у бюджета, платежа и фонда.
// Репозиторий публичный: названий и id из таблицы здесь быть не должно. Нет ключа — нет иконки.
const files = import.meta.glob("./{budgets,ritual}/*.png", {
    eager: true,
    import: "default",
})

const ICONS = new Map(
    Object.entries(files).map(([path, url]) => [
        path.split("/").pop().replace(".png", ""),
        url,
    ])
)

export const iconOf = (item) => ICONS.get(item?.icon)
