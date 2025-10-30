// src/app/api/parcerias/route.ts
import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { nome, email, empresa, telefone, mensagem } = await request.json();

    // Validação básica
    if (!nome || !email || !mensagem) {
      return NextResponse.json(
        { error: 'Nome, email e mensagem são obrigatórios' }, 
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: 'Parcerias APLLO <parcerias@sweetapllo.com>',
      to: ['geral@sweetapllo.com'],
      subject: `Nova Proposta de Parceria - ${nome}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff;">
          <div style="background-color: #b4181d; padding: 20px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Nova Proposta de Parceria</h1>
          </div>
          
          <div style="padding: 30px; background-color: #fef7d5;">
            <div style="background-color: #ffffff; padding: 25px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <h2 style="color: #b4181d; margin-top: 0;">Detalhes do Contato</h2>
              
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #b4181d; width: 120px;">Nome:</td>
                  <td style="padding: 8px 0;">${nome}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #b4181d;">Email:</td>
                  <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #b4181d;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #b4181d;">Empresa:</td>
                  <td style="padding: 8px 0;">${empresa || 'Não informado'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; font-weight: bold; color: #b4181d;">Telefone:</td>
                  <td style="padding: 8px 0;">${telefone || 'Não informado'}</td>
                </tr>
              </table>

              <hr style="margin: 25px 0; border: none; border-top: 2px solid #fef7d5;">
              
              <h3 style="color: #b4181d; margin-bottom: 15px;">Mensagem:</h3>
              <div style="background-color: #f8f9fa; padding: 20px; border-radius: 6px; line-height: 1.6; border-left: 4px solid #b4181d;">
                ${mensagem.replace(/\n/g, '<br>')}
              </div>
            </div>
          </div>
          
          <div style="background-color: #b4181d; padding: 15px; text-align: center;">
            <p style="color: #fef7d5; margin: 0; font-size: 12px;">
              Esta mensagem foi enviada através do formulário de parcerias do site APLLO.
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Erro ao enviar email' }, { status: 400 });
    }

    return NextResponse.json({ message: 'Email enviado com sucesso!', id: data?.id });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' }, 
      { status: 500 }
    );
  }
}