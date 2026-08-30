import LegalLayout, { LegalSection, LegalList } from '@/components/LegalLayout';

export const metadata = {
  title: 'Termos de Uso — Rebuy',
  description:
    'Regras de uso da plataforma Rebuy: cadastro, planos, responsabilidades do lojista e limites de responsabilidade.',
};

const SECTIONS = [
  { id: 'aceitacao', label: '1. Aceitação dos termos' },
  { id: 'servico', label: '2. O serviço' },
  { id: 'conta', label: '3. Cadastro e conta' },
  { id: 'responsabilidades', label: '4. Responsabilidades do lojista' },
  { id: 'planos', label: '5. Planos e pagamento' },
  { id: 'uso-aceitavel', label: '6. Uso aceitável' },
  { id: 'propriedade', label: '7. Propriedade intelectual' },
  { id: 'disponibilidade', label: '8. Disponibilidade do serviço' },
  { id: 'responsabilidade', label: '9. Limitação de responsabilidade' },
  { id: 'encerramento', label: '10. Suspensão e encerramento' },
  { id: 'alteracoes', label: '11. Alterações destes termos' },
  { id: 'lei', label: '12. Lei aplicável e foro' },
  { id: 'contato', label: '13. Contato' },
];

export default function TermosPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Termos de uso"
      updatedAt="29 de agosto de 2026"
      sections={SECTIONS}
    >
      <LegalSection id="aceitacao" title="1. Aceitação dos termos">
        <p>
          Estes termos regulam o uso da plataforma Rebuy — campanhas automáticas de WhatsApp,
          cupons rastreáveis e dashboard de recorrência para lojistas. Ao criar uma conta ou
          usar o serviço, você declara ter lido, entendido e aceitado estes termos e a nossa{' '}
          <a href="/privacidade" className="text-coral font-semibold hover:underline">
            Política de Privacidade
          </a>
          . Se não concordar com algum ponto, não utilize a plataforma.
        </p>
      </LegalSection>

      <LegalSection id="servico" title="2. O serviço">
        <p>
          A Rebuy oferece uma plataforma para que lojistas configurem campanhas automáticas de
          WhatsApp, criem cupons rastreáveis e acompanhem indicadores de retorno de clientes em
          um dashboard. Os planos disponíveis, seus limites e recursos podem variar conforme
          descrito na página de planos e podem ser ajustados ao longo do tempo, com aviso prévio
          quando a mudança afetar negativamente um plano já contratado.
        </p>
      </LegalSection>

      <LegalSection id="conta" title="3. Cadastro e conta">
        <p>
          Para usar a Rebuy, é preciso criar uma conta com informações verdadeiras, completas e
          atualizadas sobre você e sua empresa. Você é responsável por manter a confidencialidade
          das suas credenciais de acesso e por todas as atividades realizadas na sua conta.
          Avise-nos imediatamente em caso de uso não autorizado.
        </p>
        <p>
          A conta é destinada a lojistas e colaboradores autorizados por eles — não a
          consumidores finais, que não têm relação contratual direta com a Rebuy.
        </p>
      </LegalSection>

      <LegalSection id="responsabilidades" title="4. Responsabilidades do lojista">
        <p>
          Ao cadastrar contatos de clientes finais na plataforma, você declara e garante que:
        </p>
        <LegalList
          items={[
            'Possui base legal válida para tratar esses dados e para enviar mensagens de WhatsApp a eles, incluindo consentimento ou relação prévia com o cliente, conforme exigido pela LGPD.',
            'O conteúdo das campanhas enviadas por meio da plataforma é de sua responsabilidade, incluindo sua veracidade e conformidade com a legislação aplicável.',
            'Respeitará as políticas comerciais e de uso do WhatsApp Business ao configurar e disparar campanhas.',
            'Não usará a plataforma para enviar spam, conteúdo enganoso, discriminatório, ilegal ou que viole direitos de terceiros.',
          ]}
        />
        <p>
          O lojista é o único responsável perante seus clientes finais e perante terceiros pelo
          uso que fizer da plataforma.
        </p>
      </LegalSection>

      <LegalSection id="planos" title="5. Planos e pagamento">
        <p>
          Os planos pagos são cobrados de forma recorrente, conforme a periodicidade e o valor
          informados no momento da contratação. Os preços podem ser reajustados, com aviso prévio
          antes da renovação seguinte. O cancelamento pode ser feito a qualquer momento pelo
          dashboard, e produz efeito ao final do ciclo de cobrança já pago, sem reembolso
          proporcional, salvo disposição legal em contrário.
        </p>
        <p>
          Cobranças em atraso podem resultar em suspensão temporária do acesso a recursos pagos
          até a regularização.
        </p>
      </LegalSection>

      <LegalSection id="uso-aceitavel" title="6. Uso aceitável">
        <p>Ao usar a Rebuy, você concorda em não:</p>
        <LegalList
          items={[
            'Utilizar a plataforma para fins ilegais ou que violem direitos de terceiros.',
            'Tentar acessar áreas ou dados de outras contas sem autorização.',
            'Realizar engenharia reversa, copiar ou revender a plataforma sem autorização por escrito.',
            'Sobrecarregar deliberadamente a infraestrutura ou tentar burlar limites técnicos do serviço.',
          ]}
        />
        <p>
          Podemos suspender ou encerrar contas que violem este uso aceitável, conforme descrito
          na seção 10.
        </p>
      </LegalSection>

      <LegalSection id="propriedade" title="7. Propriedade intelectual">
        <p>
          A plataforma Rebuy, sua marca, design, código e demais elementos são de propriedade da
          Rebuy ou de seus licenciantes. Nenhuma disposição destes termos transfere ao lojista
          direitos de propriedade intelectual sobre a plataforma — apenas uma licença limitada,
          não exclusiva e intransferível de uso, enquanto durar a assinatura.
        </p>
        <p>
          Os dados que o lojista cadastra na plataforma (contatos, campanhas, cupons) continuam
          de sua titularidade.
        </p>
      </LegalSection>

      <LegalSection id="disponibilidade" title="8. Disponibilidade do serviço">
        <p>
          Empenhamo-nos para manter a plataforma disponível de forma contínua, mas não garantimos
          operação ininterrupta ou livre de erros. Podemos realizar manutenções programadas ou
          emergenciais, que serão comunicadas com antecedência razoável sempre que possível.
        </p>
        <p>
          O envio efetivo das mensagens de WhatsApp também depende da disponibilidade e das
          políticas da WhatsApp Business Platform, que não estão sob nosso controle total.
        </p>
      </LegalSection>

      <LegalSection id="responsabilidade" title="9. Limitação de responsabilidade">
        <p>
          Na máxima extensão permitida pela lei, a Rebuy não se responsabiliza por danos
          indiretos, lucros cessantes ou perda de dados decorrentes do uso ou da impossibilidade
          de uso da plataforma, nem pelo conteúdo das campanhas enviadas pelos lojistas ou por
          atos de terceiros, incluindo a WhatsApp Business Platform.
        </p>
        <p>
          Nada nestes termos exclui responsabilidades que não possam ser limitadas por lei.
        </p>
      </LegalSection>

      <LegalSection id="encerramento" title="10. Suspensão e encerramento">
        <p>
          Podemos suspender ou encerrar o acesso à plataforma em caso de violação destes termos,
          uso indevido, inadimplência ou por determinação legal, mediante aviso prévio sempre que
          possível. Você pode encerrar sua conta a qualquer momento pelo dashboard ou entrando em
          contato conosco.
        </p>
        <p>
          Encerrada a conta, seus dados serão tratados conforme descrito na nossa Política de
          Privacidade.
        </p>
      </LegalSection>

      <LegalSection id="alteracoes" title="11. Alterações destes termos">
        <p>
          Podemos atualizar estes termos para refletir mudanças no serviço ou na legislação
          aplicável. Alterações relevantes serão comunicadas com antecedência razoável, e o uso
          continuado da plataforma após a mudança entrar em vigor implica concordância com a
          nova versão.
        </p>
      </LegalSection>

      <LegalSection id="lei" title="12. Lei aplicável e foro">
        <p>
          Estes termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o
          foro do domicílio da Rebuy para dirimir eventuais controvérsias, salvo disposição legal
          em contrário aplicável a consumidores.
        </p>
      </LegalSection>

      <LegalSection id="contato" title="13. Contato">
        <p>
          Dúvidas sobre estes termos podem ser enviadas para{' '}
          <a href="mailto:contato@rebuydigital.com" className="text-coral font-semibold hover:underline">
            contato@rebuydigital.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
