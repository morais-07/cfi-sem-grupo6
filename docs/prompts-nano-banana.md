# Prompts para o Nano Banana (imagens do site)

A ideia central, igual à da imagem do poster inicial: **a célula de fabrico híbrido é UMA só máquina**. Uma estrutura contínua, com o ecrã de controlo, as quatro cabeças (aditivo, CNC, soldadura, inspeção 3D), o braço robótico e o armazém de ferramentas, todos ligados à mesma mesa rotativa. Nunca estações separadas.

Os prompts estão em inglês porque o modelo responde melhor assim.

## Como usar

1. **Cole sempre os dois blocos** ([A] e [B]) no fim de cada prompt. É isso que garante que a máquina e a peça são as mesmas em todas as imagens.
2. **Melhor ainda:** gere primeiro a imagem 1 (hero). Depois, em cada imagem seguinte, envie-a como imagem de referência e acrescente *"Use the exact same machine and the same bracket as in the reference image."*
3. Exporte em WebP (por exemplo com [Squoosh](https://squoosh.app)), com menos de 250 KB.
4. Grave com o nome exato indicado, por cima do ficheiro antigo. O site atualiza sozinho.
5. A etiqueta **"Imagem gerada por IA"** continua no site. Registem o Nano Banana na declaração de uso de IA do relatório.

## [A] A máquina (cole em todos os prompts onde ela aparece)

```
THE MACHINE — one single integrated hybrid manufacturing cell, about 4 m long and 2.3 m tall, built as ONE continuous enclosed unit (not separate stations):
- Left end: a slim dark-graphite control tower, flush with the machine body, with a large vertical touchscreen at standing height.
- Centre: a long glass-fronted work chamber. Inside, mounted side by side on ONE overhead gantry rail, four process heads in a row: a copper-tipped laser metal-deposition nozzle, a CNC milling spindle, a welding torch and a 3D-scanning head with a soft blue light. All four point down at the SAME round rotary table in the middle of the chamber.
- A white six-axis industrial robot arm, mounted on the chamber floor, loads and holds the part on that rotary table.
- Right end: a glazed tool magazine with shelves of cutting tools and wire spools, integrated in the same body.
- Body: matte light-grey panels with cobalt-blue (#2747E8) accent stripes and a thin coral (#FF6B4A) status light strip along the top. Rounded, modern, clean, like a premium product.
```

**Opcional (etiquetas como no poster):** o Nano Banana escreve bem texto curto. Para placas por cima de cada cabeça, troque a regra "no readable text" do bloco [B] por: *"Above each head, a small clean label plate reading exactly: FABRICO ADITIVO, CNC, SOLDADURA, INSPEÇÃO 3D. No other text anywhere."*

## [B] Estilo e a peça (cole em todos os prompts)

```
THE PART — the same small machined steel/aluminium bracket in every image: a triangular gusset body with a round boss on top (with a through-hole) and a flat base plate with four mounting holes.
STYLE — photorealistic product photography, premium industrial-design look, soft natural daylight from large windows mixed with warm workshop light, realistic metal reflections, shallow depth of field. Setting: a bright, friendly community fabrication workshop (cream #FAF7F2 walls, light wood workbenches, pegboard with tools, a few plants) — not a dark factory, not sci-fi. Accent colours only in small details: cobalt blue #2747E8, coral #FF6B4A, warm yellow #FFC94D. Absolutely no readable text, letters, numbers, logos or brand names; screens show only 3D models, abstract interface shapes and colour maps. No watermark.
```

---

## Imagem principal

### 1. Hero: a máquina completa
`public/media/poster/celula_hibrida.webp` · **16:9** · 1600 px

```
Wide three-quarter view of THE MACHINE standing in the community workshop, the whole machine visible from the control tower to the tool magazine. A young woman in a dark t-shirt stands at the control tower, touching the touchscreen, which shows a 3D model of THE PART. Inside the glass chamber the robot arm holds THE PART on the rotary table while the laser-deposition nozzle glows with a small bright melt pool and a few sparks. Eye-level camera, the woman on the left third, the machine filling the frame to the right.
```

## Os 7 passos (cartões da página inicial)

Ficheiros `public/media/poster/passo_1.webp` … `passo_7.webp` · **4:3** · 800 px. São cartões pequenos, por isso mantenha um só assunto, grande e centrado.

### Passo 1: necessidade do utilizador
```
Close-up of a person's hands holding a smartphone and photographing a broken version of THE PART (one corner of the base snapped off) lying on a light wooden workbench, next to small calipers. The phone screen shows the camera view of the part with a thin outline overlay. In the soft-focus background, the glowing glass front of THE MACHINE.
```

### Passo 2: a IA gera/adapta o projeto
```
Close-up of the touchscreen on THE MACHINE's control tower showing a clean 3D CAD wireframe of THE PART being completed: the missing corner is drawn in cobalt-blue lines, the rest in light grey. A finger touches the screen. The glass chamber is softly blurred behind.
```

### Passo 3: CAD + CAE, o engenheiro valida (controlo humano)
```
Over-the-shoulder shot of an engineer standing at THE MACHINE's touchscreen, looking at a finite-element stress colour map of THE PART (blue to red gradient). She holds a coral-orange tablet pen and points at the red zone, thoughtful. Focus on the screen and her hand, the machine's glass chamber softly blurred behind.
```

### Passo 4: CAM, planeamento
```
View through the glass of THE MACHINE: THE PART clamped on the rotary table, with faint glowing holographic-style toolpath lines (thin cobalt-blue and yellow curves) hovering over it, showing the planned machining path. The CNC spindle is positioned just above, ready. Clean, precise, calm.
```

### Passo 5: fabrico híbrido numa só máquina
```
Close-up inside THE MACHINE: on the rotary table, the laser-deposition nozzle builds up the missing corner of THE PART with a bright melt pool and small sparks, while the CNC spindle waits right next to it on the same gantry rail and the robot arm holds the part steady. Both heads clearly visible in the same frame, showing it is one machine.
```

### Passo 6: inspeção e controlo de qualidade
```
Close-up inside THE MACHINE: the 3D-scanning head projects a soft blue structured-light pattern onto the finished PART on the rotary table. In the corner of the frame, part of the control tower screen shows an abstract green-and-blue deviation colour map of the part.
```

### Passo 7: peça final
```
Product shot of the finished PART, freshly machined, standing on a light wooden workbench in front of THE MACHINE's softly blurred glass front, with a small coral-orange inspection tag (no writing) tied to it. Clean, proud, catalogue-quality lighting.
```

## As 3 imagens geradas no Canva (substituem as atuais)

No site, estas imagens aparecem cortadas em faixas largas no computador e em 4:3 no telemóvel. Gere em **16:9** e mantenha o assunto principal na **faixa central** da imagem.

### Visão: comunidade + plataforma + máquina
`public/media/ia/comunidade_plataforma.webp` · **16:9** · 1600 px (página inicial, "A nossa visão")

```
A small, diverse group from the community (an older farmer, a university student, a local small-business owner) stands with an engineer in front of THE MACHINE, all looking at its touchscreen, where a 3D model of THE PART rotates. The engineer explains, the others smile and point. Inside the glass chamber behind them the robot arm and the four heads are visible. Warm, collaborative, documentary feel; people and screen in the central horizontal band.
```

### Impacto: peças reparadas
`public/media/ia/pecas_reparadas.webp` · **16:9** · 1400 px (página inicial e "Impacto & Ética")

```
A long light wooden workbench in front of THE MACHINE (softly blurred in the background, its blue scanning light glowing) with a neat row of repaired and remanufactured metal parts: THE PART, a bicycle crank, a small gear, a valve body, a door hinge and an agricultural tool part, each with a small coral-orange tag without writing. A technician's hands place the last part in the row. Parts and hands in the central horizontal band, even soft light.
```

### Célula piloto (página "Como funciona")
`public/media/ia/celula_piloto.webp` · **16:9** · 1600 px

```
Front view of THE MACHINE as the centrepiece of a university pilot lab, seen whole and centred, with a technician on the left using the touchscreen and another on the right checking THE PART with calipers at a small bench attached to the machine's side. Everything belongs to the same single machine — no separate stations, no separate furnace or scanning table. Cobalt-blue safety floor markings outline the machine's footprint on a light grey epoxy floor. Machine in the central horizontal band.
```

---

## Dicas

- **Se a máquina sair dividida em várias máquinas,** acrescente: *"IMPORTANT: one single machine, one continuous body, one shared rotary table — do not split it into separate machines or stations."*
- **Se aparecer texto estranho nos ecrãs,** peça: *"remove all text and letters from screens and machine panels"*.
- **Para a peça ficar igual em todas as imagens,** envie como referência a imagem do passo 2 (ou o `passo_2.webp` atual).
