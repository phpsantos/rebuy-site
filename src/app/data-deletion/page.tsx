import LegalLayout, { LegalSection, LegalList } from '@/components/LegalLayout';

export const metadata = {
  title: 'Exclusão de Dados — Rebuy',
  description:
    'Como solicitar a exclusão dos seus dados pessoais na plataforma Rebuy, incluindo dados de contas de lojistas e de clientes finais cadastrados em campanhas.',
};

const SECTIONS = [
  { id: 'introducao', label: '1. Introdução' },
  { id: 'quem-pode-solicitar', label: '2. Quem pode solicitar' },
  { id: 'lojistas', label: '3. Se você é lojista' },
  { id: 'clientes-finais', label: '4. Se você é cliente de uma loja' },
  { id: 'o-que-e-excluido', label: '5. O que é excluído e prazo' },
  { id: 'contato', label: '6. Contato' },
];

export default function DataDeletionPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Exclusão de dados"
      updatedAt="31 de agosto de 2026"
      sections={SECTIONS}
    >
      <LegalSection id="introducao" title="1. Introdução">
        <p>
          Esta página explica como solicitar a exclusão dos seus dados pessoais tratados pela
          Rebuy, em conformidade com a Lei Geral de Proteção de Dados (LGPD) e com os requisitos
          de exclusão de dados de plataformas como a Meta/WhatsApp Business Platform.
        </p>
        <p>
          Se você conectou sua conta a algum login social (ex: Facebook/Meta) ou usa um produto
          que se integra à Rebuy, esta é a instrução de exclusão de dados referente ao nosso
          aplicativo.
        </p>
      </LegalSection>

      <LegalSection id="quem-pode-solicitar" title="2. Quem pode solicitar">
        <p>Atendemos solicitações de exclusão de dois grupos de pessoas, de forma diferente:</p>
        <LegalList
          items={[
            <>
              <strong>Lojistas</strong> — donos de conta na Rebuy, que contrataram a plataforma
              para rodar campanhas de WhatsApp e cupons.
            </>,
            <>
              <strong>Clientes finais</strong> — pessoas cujo contato (nome e número de WhatsApp)
              foi cadastrado por um lojista na plataforma para receber campanhas, mas que não têm
              conta própria na Rebuy.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection id="lojistas" title="3. Se você é lojista">
        <p>
          Para solicitar a exclusão da sua conta e de todos os dados associados a ela (dados
          cadastrais da empresa, campanhas, cupons e contatos importados), envie um e-mail para{' '}
          <a
            href="mailto:contato@rebuydigital.com?subject=Solicitação de exclusão de dados"
            className="text-coral font-semibold hover:underline"
          >
            contato@rebuydigital.com
          </a>{' '}
          a partir do endereço cadastrado na sua conta, com o assunto{' '}
          <strong>&quot;Solicitação de exclusão de dados&quot;</strong>, informando o nome ou
          CNPJ da empresa.
        </p>
        <p>
          Vamos confirmar sua identidade antes de processar a exclusão, para evitar que terceiros
          apaguem dados de uma conta que não é deles.
        </p>
      </LegalSection>

      <LegalSection id="clientes-finais" title="4. Se você é cliente de uma loja">
        <p>
          Se você recebeu uma mensagem de campanha ou um cupom de uma loja que usa a Rebuy, os
          seus dados foram cadastrados pela própria loja — ela é a controladora dessas
          informações, e a Rebuy atua apenas como operadora, processando-as conforme instrução
          dela.
        </p>
        <p>
          Por isso, o caminho mais rápido é pedir a exclusão diretamente à loja onde você é
          cliente. Se preferir, ou se não conseguir contato com a loja, você também pode nos
          escrever para{' '}
          <a
            href="mailto:contato@rebuydigital.com?subject=Solicitação de exclusão de dados (cliente final)"
            className="text-coral font-semibold hover:underline"
          >
            contato@rebuydigital.com
          </a>{' '}
          informando o nome da loja e o número de WhatsApp cadastrado, e nós repassamos ou
          processamos a solicitação junto à loja responsável.
        </p>
      </LegalSection>

      <LegalSection id="o-que-e-excluido" title="5. O que é excluído e prazo">
        <p>
          Após confirmada a solicitação, removemos os dados pessoais associados em até{' '}
          <strong>30 dias corridos</strong>. Podemos manter, por prazo adicional, apenas os dados
          exigidos por obrigação legal, fiscal ou para exercício regular de direitos em disputas —
          por exemplo, registros de faturamento que a legislação exige guardar por determinado
          período.
        </p>
        <p>
          Mais detalhes sobre como tratamos e retemos dados estão na nossa{' '}
          <a href="/privacy" className="text-coral font-semibold hover:underline">
            Política de Privacidade
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="contato" title="6. Contato">
        <p>
          Dúvidas sobre exclusão de dados podem ser enviadas para{' '}
          <a href="mailto:contato@rebuydigital.com" className="text-coral font-semibold hover:underline">
            contato@rebuydigital.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
