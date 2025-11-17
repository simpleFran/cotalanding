
'use client'
import React, { useMemo, useState } from "react";
import { Info, ChevronRight, Truck, Share2, Loader2 } from "lucide-react";

/**
 * CotaExpress — Form + Card Premium (Visual A)
 * 
 * Visual: corporativo premium (azul marinho + cinzas)
 * Tecnologias: React + Tailwind + lucide-react
 * 
 * Objetivo:
 *  - Atualizar formulário + card com microcopy profissional
 *  - Incluir mock de distância e pedágio (C)
 *  - UX confiante, sem poluição
 * 
 * Observação:
 *  - Este componente é client-side e demonstra a UX do MVP
 *  - Integração com DB/API pode ser plugada no handleSubmit
 */

// === Configurações de tema (Visual A) ===
const brand = {
  primary: "#0B1C3D", // azul marinho
  primaryHover: "#102552",
  accent: "#2F6FED", // azul destaque
  muted: "#6B7280", // cinza médio
  line: "#E5E7EB", // cinza claro
};

// === Mock técnico (C) — distância e pedágios ===
const MOCK_DISTANCE_KM = 200;
const MOCK_TOLL_BR = 85; // R$

// Tipos básicos de entrada
interface QuoteInput {
  origem: string;
  destino: string;
  pesoKg: number; // peso real
  comprimentoM: number;
  larguraM: number;
  alturaM: number;
  valorNF: number; // valor da nota fiscal em R$
}

interface CompanyPricing {
  precoPorTonelada: number; // R$/ton
  precoPorKm: number; // R$/km
  precoPorMetroCubico: number; // R$/m³
  taxaFixa: number; // R$
}

// Exemplo de pricing por empresa (JN) — pode vir do servidor via props
const JN_PRICING: CompanyPricing = {
  precoPorTonelada: 320, // por ton
  precoPorKm: 2.7,
  precoPorMetroCubico: 180,
  taxaFixa: 28,
};

// === Funções de cálculo ===
function toTon(pesoKg: number) {
  return Math.max(pesoKg, 0) / 1000;
}

function volumeM3({ comprimentoM, larguraM, alturaM }: QuoteInput) {
  return Math.max(comprimentoM, 0) * Math.max(larguraM, 0) * Math.max(alturaM, 0);
}

function baseCobrancaKgOuCubagem(input: QuoteInput, pricing: CompanyPricing) {
  const pesoTon = toTon(input.pesoKg);
  const vol = volumeM3(input);
  const custoPorPeso = pesoTon * pricing.precoPorTonelada;
  const custoPorCubagem = vol * pricing.precoPorMetroCubico;
  const base = Math.max(custoPorPeso, custoPorCubagem);
  return { base, criterio: custoPorPeso >= custoPorCubagem ? "peso" : "cubagem", pesoTon, vol };
}

function gris(valorNF: number) {
  return (Math.max(valorNF, 0) * 0.0025); // 0,25%
}

function calcularEstimativa(input: QuoteInput, pricing: CompanyPricing) {
  const { base, criterio, pesoTon, vol } = baseCobrancaKgOuCubagem(input, pricing);
  const custoKm = MOCK_DISTANCE_KM * pricing.precoPorKm;
  const custoPedagios = MOCK_TOLL_BR;
  const custoGRIS = gris(input.valorNF);
  const subtotal = base + custoKm + custoPedagios + custoGRIS + pricing.taxaFixa;

  return {
    total: Math.max(0, Math.round(subtotal * 100) / 100),
    breakdown: {
      criterio,
      pesoTon: Math.round(pesoTon * 1000) / 1000,
      volM3: Math.round(vol * 1000) / 1000,
      base,
      custoKm,
      custoPedagios,
      custoGRIS,
      taxaFixa: pricing.taxaFixa,
    },
    meta: {
      distanciaKm: MOCK_DISTANCE_KM,
      pedagioBr: MOCK_TOLL_BR,
      trajeto: "Trajeto padrão (mock)",
    },
  };
}

// === Componentes de UI ===
function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-sm font-medium text-gray-700 mb-1">{children}</label>;
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={[
        "w-full rounded-xl border px-3 py-2 text-sm",
        "focus:outline-none focus:ring-2",
        "bg-white",
        `border-[${brand.line}] focus:ring-[${brand.accent}] focus:border-transparent`,
      ].join(" ")}
    />
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium text-gray-700 bg-white">
      {children}
    </span>
  );
}

function PrimaryButton(
  props: React.ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }
) {
  const { loading, children, ...rest } = props;
  return (
    <button
      {...rest}
      className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-white text-sm font-medium shadow-sm"
      style={{ backgroundColor: brand.accent }}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ChevronRight className="h-4 w-4" />} {children}
    </button>
  );
}

function GhostButton(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={`inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium text-[${brand.primary}] border`}
    >
      <Share2 className="h-4 w-4" /> Compartilhar
    </button>
  );
}

// === Card de Resultado ===
function ResultadoCard({
  valor,
  breakdown,
  meta,
  onCTA,
}: {
  valor: number;
  breakdown: ReturnType<typeof calcularEstimativa>["breakdown"];
  meta: ReturnType<typeof calcularEstimativa>["meta"];
  onCTA: () => void;
}) {
  return (
    <div className="w-full rounded-3xl border shadow-sm overflow-hidden bg-white">
      <div className="p-5 sm:p-6 flex items-center justify-between" style={{ backgroundColor: brand.primary, color: "white" }}>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-2xl bg-white/10">
            <Truck className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider opacity-80">Cotação</div>
            <div className="text-2xl sm:text-3xl font-semibold">R$ {valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</div>
          </div>
        </div>
        <Tag>Estimado</Tag>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-2 text-sm text-gray-600">
          <Info className="h-4 w-4 mt-0.5 text-gray-500" />
          <p>
            <span className="font-medium">Valor inicial.</span> A transportadora confirmará após análise da rota e pedágios.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <dl className="space-y-2 text-sm text-gray-700">
            <div className="flex justify-between border-b pb-2">
              <dt>Base ({breakdown.criterio === "peso" ? "peso" : "cubagem"})</dt>
              <dd>R$ {breakdown.base.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-b pb-2">
              <dt>GRIS (0,25%)</dt>
              <dd>R$ {breakdown.custoGRIS.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-b pb-2">
              <dt>Taxa fixa</dt>
              <dd>R$ {breakdown.taxaFixa.toFixed(2)}</dd>
            </div>
          </dl>

          <dl className="space-y-2 text-sm text-gray-700">
            <div className="flex justify-between border-b pb-2">
              <dt>Distância</dt>
              <dd>{meta.distanciaKm} km</dd>
            </div>
            <div className="flex justify-between border-b pb-2">
              <dt>Custos por km</dt>
              <dd>R$ {breakdown.custoKm.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between border-b pb-2">
              <dt>Pedágios</dt>
              <dd>R$ {breakdown.custoPedagios.toFixed(2)}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
          <PrimaryButton onClick={onCTA}>Quero valor final</PrimaryButton>
          <GhostButton onClick={() => navigator.share?.({ title: "Cotação CotaExpress", text: `Cotação estimada: R$ ${valor.toFixed(2)}` })} />
        </div>

        <div className="flex items-start gap-2 text-xs text-gray-500 border-t pt-4">
          <Info className="h-3.5 w-3.5 mt-0.5" />
          <p>
            Cálculo simplificado. Para valor final com rota e pedágios detalhados, solicite retorno.
          </p>
        </div>
      </div>
    </div>
  );
}

// === Formulário ===
export default function CotaExpressQuote() {
  const [input, setInput] = useState<QuoteInput>({
    origem: "Uruguaiana/RS",
    destino: "Porto Alegre/RS",
    pesoKg: 500,
    comprimentoM: 1.2,
    larguraM: 0.8,
    alturaM: 0.9,
    valorNF: 12000,
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof calcularEstimativa> | null>(null);

  const canCalcular = useMemo(() => input.origem && input.destino && (input.pesoKg > 0 || volumeM3(input) > 0), [input]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    // Caso queira persistir, você pode fazer POST aqui.
    // await fetch("/api/cotacoes", { method: "POST", body: JSON.stringify({ input, pricing: JN_PRICING }) })

    const estimativa = calcularEstimativa(input, JN_PRICING);
    setResult(estimativa);
    setLoading(false);
  }

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: "#F8FAFC" }}>
      <div className="mx-auto max-w-5xl p-6 sm:p-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold" style={{ color: brand.primary }}>CotaExpress — Cotação Instantânea</h1>
          <p className="text-sm text-gray-600 mt-1">JN Transportes · Visual A (premium corporativo)</p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulário */}
          <form onSubmit={handleSubmit} className="rounded-3xl border bg-white p-5 sm:p-6 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Label>Origem</Label>
                <Input
                  placeholder="Cidade/UF"
                  value={input.origem}
                  onChange={(e) => setInput((s) => ({ ...s, origem: e.target.value }))}
                />
              </div>
              <div className="sm:col-span-2">
                <Label>Destino</Label>
                <Input
                  placeholder="Cidade/UF"
                  value={input.destino}
                  onChange={(e) => setInput((s) => ({ ...s, destino: e.target.value }))}
                />
              </div>

              <div>
                <Label>Peso (kg)</Label>
                <Input
                  type="number"
                  min={0}
                  value={input.pesoKg}
                  onChange={(e) => setInput((s) => ({ ...s, pesoKg: Number(e.target.value) }))}
                />
              </div>
              <div>
                <Label>Comprimento (m)</Label>
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  value={input.comprimentoM}
                  onChange={(e) => setInput((s) => ({ ...s, comprimentoM: Number(e.target.value) }))}
                />
              </div>
              <div>
                <Label>Largura (m)</Label>
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  value={input.larguraM}
                  onChange={(e) => setInput((s) => ({ ...s, larguraM: Number(e.target.value) }))}
                />
              </div>
              <div>
                <Label>Altura (m)</Label>
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  value={input.alturaM}
                  onChange={(e) => setInput((s) => ({ ...s, alturaM: Number(e.target.value) }))}
                />
              </div>

              <div className="sm:col-span-2">
                <Label>Valor da NF (R$)</Label>
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  value={input.valorNF}
                  onChange={(e) => setInput((s) => ({ ...s, valorNF: Number(e.target.value) }))}
                />
              </div>
            </div>

            {/* Aviso de transparência no formulário */}
            <div className="mt-5 flex items-start gap-2 text-xs text-gray-600">
              <Info className="h-3.5 w-3.5 mt-0.5" />
              <p>
                <span className="font-medium">Cotação estimada</span> com base nos dados informados.
                O valor final pode variar conforme rota e pedágios.
              </p>
            </div>

            <div className="mt-4">
              <PrimaryButton type="submit" disabled={!canCalcular} loading={loading}>
                Gerar cotação
              </PrimaryButton>
            </div>
          </form>

          {/* Card de Resultado */}
          <div className="space-y-4">
            {!result ? (
              <div className="rounded-3xl border border-dashed bg-white p-8 text-center text-gray-500">
                Preencha os dados e gere a cotação. O resultado aparece aqui.
              </div>
            ) : (
              <ResultadoCard
                valor={result.total}
                breakdown={result.breakdown}
                meta={result.meta}
                onCTA={() => alert("Lead marcado como interessado em valor final. Dispare o contato do comercial.")}
              />
            )}

            {/* Observação secundária (não polui) */}
            <div className="flex items-start gap-2 text-xs text-gray-500">
              <Info className="h-3.5 w-3.5 mt-0.5" />
              <p>
                Para integração real com distância e pedágios, substitua os valores mockados no servidor
                (Google Distance Matrix / provedor de pedágios) e persista `distanciaKm` e `pedagiosBr` na cotação.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
