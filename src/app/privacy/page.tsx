import LegalLayout, { LegalSection, LegalList } from '@/components/LegalLayout';

export const metadata = {
  title: 'Política de Privacidade — Rebuy',
  description:
    'Como a Rebuy coleta, usa e protege os dados de lojistas e dos clientes finais na plataforma.',
};

const SECTIONS = [
  { id: 'introducao', label: '1. Introdução' },
  { id: 'dados-coletados', label: '2. Dados que coletamos' },
  { id: 'como-usamos', label: '3. Como usamos os dados' },
  { id: 'base-legal', label: '4. Base legal' },
  { id: 'papel-lojista', label: '5. Papel do lojista' },
  { id: 'compartilhamento', label: '6. Compartilhamento' },
  { id: 'transferencia', label: '7. Transferência internacional' },
  { id: 'retencao', label: '8. Retenção e eliminação' },
  { id: 'seguranca', label: '9. Segurança' },
  { id: 'direitos', label: '10. Seus direitos' },
  { id: 'cookies', label: '11. Cookies' },
  { id: 'alteracoes', label: '12. Alterações' },
  { id: 'contato', label: '13. Contato' },
];

export default function PrivacidadePage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Política de privacidade"
      updatedAt="29 de agosto de 2026"
      sections={SECTIONS}
    >
      <LegalSection id="introducao" title="1. Introdução">
        <p>
          Esta política explica como a Rebuy (&quot;Rebuy&quot;, &quot;nós&quot;) coleta, usa,
          armazena e compartilha dados pessoais ao operar sua plataforma de recorrência para o
          varejo — campanhas automáticas de WhatsApp, cupons rastreáveis e o dashboard de
          clientes.
        </p>
        <p>
          Ela se aplica a dois grupos de pessoas: os <strong>lojistas</strong> que criam uma
          conta na Rebuy para usar a plataforma, e os <strong>clientes finais</strong> dos
          lojistas, cujos contatos são cadastrados na plataforma para o envio de campanhas.
        </p>
        <p>
          Tratamos dados pessoais em conformidade com a Lei Geral de Proteção de Dados
          (Lei nº 13.709/2018 — LGPD). Ao usar a Rebuy, você concorda com as práticas descritas
          aqui.
        </p>
      </LegalSection>

      <LegalSection id="dados-coletados" title="2. Dados que coletamos">
        <p>
          <strong>Dados da conta do lojista:</strong> nome, e-mail, telefone, dados da empresa
          (razão social, CNPJ, endereço, segmento), credenciais de acesso e dados de pagamento
          processados pelo nosso parceiro de cobrança.
        </p>
        <p>
          <strong>Dados dos clientes finais:</strong> nome, número de WhatsApp e histórico de
          compras/uso de cupons que o próprio lojista cadastra ou importa na plataforma para
          montar suas campanhas e segmentações. A Rebuy não coleta esses dados diretamente do
          consumidor final — quem faz isso é o lojista.
        </p>
        <p>
          <strong>Dados de uso:</strong> páginas acessadas, ações realizadas no dashboard,
          registros de entrega/leitura de mensagens de campanhas, endereço IP e identificadores
          de dispositivo, coletados automaticamente para operar e melhorar o produto.
        </p>
      </LegalSection>

      <LegalSection id="como-usamos" title="3. Como usamos os dados">
        <LegalList
          items={[
            'Criar e manter a conta do lojista e autenticar seu acesso.',
            'Disparar as campanhas de WhatsApp e gerar os cupons configurados pelo lojista.',
            'Calcular métricas de entrega, retorno de clientes e demais indicadores do dashboard.',
            'Processar pagamentos e gerenciar assinaturas de planos.',
            'Dar suporte, responder solicitações e comunicar mudanças importantes no serviço.',
            'Detectar fraude, abuso e uso indevido da plataforma, e manter a segurança do sistema.',
            'Cumprir obrigações legais e regulatórias.',
          ]}
        />
      </LegalSection>

      <LegalSection id="base-legal" title="4. Base legal">
        <p>Tratamos dados pessoais com base em uma ou mais das seguintes hipóteses da LGPD:</p>
        <LegalList
          items={[
            <>
              <strong>Execução de contrato:</strong> para prestar o serviço que o lojista
              contratou.
            </>,
            <>
              <strong>Legítimo interesse:</strong> para melhorar o produto, prevenir fraude e
              garantir a segurança da plataforma.
            </>,
            <>
              <strong>Cumprimento de obrigação legal:</strong> quando exigido por lei, por
              exemplo em matéria fiscal.
            </>,
            <>
              <strong>Consentimento:</strong> quando aplicável, como no caso de comunicações de
              marketing próprias da Rebuy.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="papel-lojista" title="5. Papel do lojista">
        <p>
          Para os dados dos clientes finais, o <strong>lojista é o controlador</strong> — é ele
          quem decide cadastrar esses contatos na plataforma e é responsável por ter uma base
          legal válida para isso, incluindo o consentimento ou a relação prévia necessária para
          enviar mensagens de WhatsApp aos seus próprios clientes.
        </p>
        <p>
          A Rebuy atua como <strong>operadora</strong> desses dados: processamos essas
          informações apenas para prestar o serviço contratado pelo lojista, seguindo suas
          instruções e as políticas comerciais do WhatsApp Business.
        </p>
      </LegalSection>

      <LegalSection id="compartilhamento" title="6. Compartilhamento de dados">
        <p>Compartilhamos dados pessoais apenas quando necessário para operar o serviço:</p>
        <LegalList
          items={[
            'Provedores de infraestrutura e hospedagem em nuvem, que armazenam os dados da plataforma.',
            'Meta/WhatsApp Business Platform, para o envio efetivo das mensagens de campanha.',
            'Processadores de pagamento, para cobrança das assinaturas.',
            'Autoridades públicas, quando exigido por lei, ordem judicial ou requisição regulatória.',
          ]}
        />
        <p>Não vendemos dados pessoais a terceiros.</p>
      </LegalSection>

      <LegalSection id="transferencia" title="7. Transferência internacional">
        <p>
          Parte da nossa infraestrutura de nuvem pode estar hospedada fora do Brasil. Nesses
          casos, adotamos salvaguardas contratuais e técnicas compatíveis com a LGPD para
          garantir um nível adequado de proteção aos dados transferidos.
        </p>
      </LegalSection>

      <LegalSection id="retencao" title="8. Retenção e eliminação">
        <p>
          Mantemos os dados pessoais enquanto a conta do lojista estiver ativa e pelo período
          adicional necessário para cumprir obrigações legais, fiscais ou para resolver disputas.
          Após o encerramento da conta, os dados são eliminados ou anonimizados, exceto quando a
          lei exigir sua conservação por prazo específico.
        </p>
      </LegalSection>

      <LegalSection id="seguranca" title="9. Segurança">
        <p>
          Adotamos medidas técnicas e administrativas para proteger os dados pessoais contra
          acessos não autorizados e situações acidentais ou ilícitas de destruição, perda,
          alteração, comunicação ou difusão, incluindo criptografia em trânsito, controle de
          acesso por autenticação e segmentação de ambientes.
        </p>
      </LegalSection>

      <LegalSection id="direitos" title="10. Seus direitos">
        <p>Nos termos da LGPD, o titular dos dados pode solicitar:</p>
        <LegalList
          items={[
            'Confirmação da existência de tratamento e acesso aos dados.',
            'Correção de dados incompletos, inexatos ou desatualizados.',
            'Anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei.',
            'Portabilidade dos dados a outro fornecedor de serviço.',
            'Revogação do consentimento e eliminação dos dados tratados com base nele.',
            'Informação sobre com quem seus dados foram compartilhados.',
          ]}
        />
        <p>
          Clientes finais que desejem exercer esses direitos sobre dados usados em campanhas
          devem procurar diretamente o lojista responsável pelo cadastro, que é o controlador
          dessas informações. Solicitações relacionadas à conta do lojista podem ser feitas
          diretamente para a Rebuy pelo contato abaixo.
        </p>
        <p>
          Para instruções específicas sobre como pedir a exclusão dos seus dados, veja nossa
          página de{' '}
          <a href="/data-deletion" className="text-coral font-semibold hover:underline">
            Exclusão de dados
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="11. Cookies">
        <p>
          Usamos cookies e tecnologias similares para manter sua sessão autenticada, lembrar
          preferências e entender como o site e o dashboard são utilizados. Você pode gerenciar
          cookies nas configurações do seu navegador, mas desativá-los pode afetar o
          funcionamento de partes da plataforma.
        </p>
      </LegalSection>

      <LegalSection id="alteracoes" title="12. Alterações desta política">
        <p>
          Podemos atualizar esta política periodicamente para refletir mudanças no produto ou na
          legislação aplicável. Alterações relevantes serão comunicadas por e-mail ou por aviso
          na plataforma antes de entrarem em vigor.
        </p>
      </LegalSection>

      <LegalSection id="contato" title="13. Contato">
        <p>
          Dúvidas sobre esta política ou sobre o tratamento de dados pessoais podem ser enviadas
          para{' '}
          <a href="mailto:contato@rebuydigital.com" className="text-coral font-semibold hover:underline">
            contato@rebuydigital.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
