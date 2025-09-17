$(document).ready(function() {
  $('.sidebar-link').click(function(e) {
    e.preventDefault();
    
    const $link = $(this);
    let $content = $link.next('.sidebar-content');
    const $icon = $link.find('i');
    
    if ($content.length > 0) {
      $content.slideToggle(300);
      $icon.toggleClass('bi-chevron-right bi-chevron-down');
    } else {
      const linkText = $link.find('span').text();
      let contentText = '';
      
      switch(linkText) {
        case 'Outras opções de registro':
          contentText = '<p>• Registro de entrada</p><p>• Registro de saída</p><p>• Registro de intervalo</p><p>• Registro de horas extras</p>';
          break;
        case 'Últimos registros':
          contentText = '<p>• 08:30 - Entrada</p><p>• 12:00 - Saída para almoço</p><p>• 13:00 - Retorno do almoço</p><p>• 17:30 - Saída</p>';
          break;
        case 'Controle de ponto':
          contentText = '<p>• Histórico de registros</p><p>• Relatórios de ponto</p><p>• Ajustes de horário</p><p>• Solicitações de correção</p>';
          break;
        case 'Pendências no seu ponto':
          contentText = '<p>• 2 registros pendentes de aprovação</p><p>• 1 solicitação de ajuste em análise</p><p>• 3 horas extras não computadas</p>';
          break;
        default:
          contentText = '<p>Conteúdo relacionado a: ' + linkText + '</p>';
      }
      
      $content = $('<div class="sidebar-content" style="display: none;">' + contentText + '</div>');
      $link.after($content);
      
      $content.slideDown(300);
      $icon.removeClass('bi-chevron-right').addClass('bi-chevron-down');
    }
  });

  $('#hamburgerMenu').click(function() {
    $(this).toggleClass('active');
    $('#mobileNav').toggleClass('active');
    $('body').toggleClass('menu-open');
  });

  $('#mobileNav a').click(function() {
    $('#hamburgerMenu').removeClass('active');
    $('#mobileNav').removeClass('active');
    $('body').removeClass('menu-open');
  });

  $(document).click(function(e) {
    if (!$(e.target).closest('#hamburgerMenu, #mobileNav').length) {
      $('#hamburgerMenu').removeClass('active');
      $('#mobileNav').removeClass('active');
      $('body').removeClass('menu-open');
    }
  });
});
