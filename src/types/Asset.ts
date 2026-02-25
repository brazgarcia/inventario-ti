export type AssetStatus = "Em uso" | "Estoque" | "Manutencao"

export interface Asset {
    id: string
    nome: string
    tipo: "Notebook" | "Desktop"
    setor: string
    status: AssetStatus
}

