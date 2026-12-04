# Prompts para o Nano Banana (imagens do site)

Os prompts estão em inglês porque o modelo responde melhor assim. Cada um diz onde a imagem entra no site, o nome do ficheiro a gravar e a proporção.

**Depois de gerar:**

- Exporte em WebP (por exemplo com [Squoosh](https://squoosh.app)), com menos de 250 KB e a largura indicada.
- Grave com o nome exato indicado e substitua o ficheiro antigo. O site não precisa de outra alteração.
- Estas imagens continuam a ser geradas por IA, por isso a etiqueta amarela **"Imagem gerada por IA"** fica no site. Registe também a ferramenta na declaração de uso de IA (Secção 8 do relatório).

## Bloco de estilo (cole no fim de cada prompt)

```
Style: editorial documentary photography, natural soft daylight from large windows, shot on a 35mm lens, shallow depth of field, realistic materials (machined steel, aluminium, matte powder-coated machine panels). Colour palette: warm cream walls (#FAF7F2), cobalt-blue accents (#2747E8) on machine panels and tool handles, small coral-orange details (#FF6B4A), occasional warm yellow (#FFC94D). Clean, optimistic, human, not sci-fi. Absolutely no readable text, letters, numbers, logos or brand names anywhere — screens show only abstract shapes, 3D models and colour maps. No watermarks.
```

---

## 1. Hero: a célula de fabrico híbrido
`public/media/poster/celula_hibrida.webp` · **16:9** · 1600 px

```
Wide shot of a compact hybrid manufacturing cell inside a bright community workshop at a university. A glass-enclosed machine combines a laser metal-deposition head, a CNC milling spindle and a robotic arm working on the same small steel bracket on a rotary table; a soft blue scanning light inspects the part. In the foreground, a young woman in a dark t-shirt touches a large touchscreen beside the cell, which shows a rotating 3D model of the bracket. Wooden workbench with a few metal parts in the foreground, plants and pegboard with tools in the background. Three-quarter view, eye level, plenty of calm negative space on the left side.
```

## 2. Passo 1: o utilizador fotografa a peça partida
`public/media/poster/passo_1.webp` · **4:3** · 640 px (cartão do passo 1 na página inicial)

```
Close-up of hands holding a smartphone, photographing a broken metal bracket placed on a cream-coloured workbench next to a small ruler and calipers. The phone screen shows the camera view of the part with an abstract outline overlay. Warm, friendly, everyday scene in a community repair workshop; shallow depth of field.
```

## 3. Passo 3: o engenheiro valida (controlo humano)
`public/media/poster/passo_3.webp` · **4:3** · 640 px (cartão do passo 3)

```
A mechanical engineer in her thirties sits at a desk with two monitors in a bright workshop office. One screen shows a 3D CAD model of a metal bracket, the other a finite-element stress colour map (blue to red) of the same part. She points at the red area with a pen, thoughtful and focused. Coral-orange notebook and cobalt-blue mug on the desk. Over-the-shoulder composition, natural light.
```

## 4. Passo 5: fabrico híbrido (aditivo + CNC)
`public/media/poster/passo_5.webp` · **4:3** · 640 px (cartão do passo 5)

```
Macro close-up inside a hybrid machine: a laser metal-deposition nozzle building up a worn edge on a steel part with a small bright melt pool and a few sparks, while a CNC milling tool waits next to it. Shallow depth of field, cool metallic tones with cobalt-blue machine details, warm glow of the melt pool. Industrial but clean, no text.
```

## 5. Passo 6: inspeção 3D
`public/media/poster/passo_6.webp` · **4:3** · 640 px (cartão do passo 6)

```
A structured-light 3D scanner projects a soft blue light pattern onto a freshly machined steel bracket on a measuring table. A technician's gloved hand adjusts the part. On a monitor in the background, an abstract colour deviation map (green and blue tones) of the part. Clean, precise, calm atmosphere.
```

## 6. Impacto: peças reparadas
`public/media/ia/pecas_reparadas.webp` · **16:9** · 1400 px (substitui a atual)

```
Top-down flat-lay on a cream workbench: a neat grid of repaired and remanufactured metal parts (a bicycle crank, a small gear, a valve body, a hinge, a machine bracket, an agricultural tool part), each with a small coral-orange paper tag without writing. A few tools (calipers, a hex key) and a cobalt-blue cloth at the edge. Even soft lighting, product-catalogue look.
```

## 7. Visão: comunidade e plataforma
`public/media/ia/comunidade_plataforma.webp` · **16:9** · 1600 px (substitui a atual)

```
A diverse small group (a retired farmer, a student, a local small-business owner and an engineer) gathered around a tablet in a bright community fabrication lab, looking at a 3D model of a replacement part. Behind them, slightly out of focus, a compact manufacturing cell with a robotic arm. Warm, collaborative mood, everyone smiling naturally, documentary style.
```

## 8. Célula piloto (página "Como funciona")
`public/media/ia/celula_piloto.webp` · **4:3** · 1400 px (substitui a atual)

```
Isometric-looking wide view of a pilot manufacturing cell layout in a university lab: a hybrid laser-deposition/CNC machine, a 3D-scanning station, a heat-treatment furnace, a workbench with computers and a small parts storage rack, organised in clear zones on a light grey epoxy floor with cobalt-blue floor markings. Daylight, clean, organised, no people or one person in the distance.
```

---

**Dicas**

- Se aparecer texto nos ecrãs ou nas máquinas, peça: *"remove all text and letters from screens and machines"*.
- Para manter a mesma peça em vários passos, envie o `passo_2.webp` como imagem de referência e acrescente *"use the exact same bracket design as the reference image"*.
