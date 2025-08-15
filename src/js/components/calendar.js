export default function(){

  function CalendarApp(date) {

    if (!(date instanceof Date)) {
      date = new Date();
    }

    this.days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    this.months = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    this.months3 = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
    this.months2 = ['Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня', 'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'];

      this.eles = {
    };
    this.calDaySelected = null;

    this.calendar = document.getElementById("calendar-app");

    this.calendarView = document.getElementById("dates");
    this.calendarViewMonth = document.getElementById("dates-months");

    this.calendarMonthDiv = document.getElementById("calendar-month");
    this.calendarMonthDiv2 = document.getElementById("calendar-month2");
    this.calendarMonthLastDiv = document.getElementById("calendar-month-last");
    this.calendarMonthLastDiv2 = document.getElementById("calendar-year-last");
    this.calendarMonthNextDiv = document.getElementById("calendar-month-next");
    this.calendarMonthNextDiv2 = document.getElementById("calendar-year-next");

    this.dayInspirationalQuote = document.getElementById("inspirational-quote");

    this.todayIsSpan = document.getElementById("day-view1-date");
    // this.eventsCountSpan = document.getElementById("footer-events");
    this.dayViewEle = document.getElementById("day-view1");
    this.dayViewExitEle = document.getElementById("day-view-exit");
    this.dayViewDateEle = document.getElementById("day-view1-date");
    this.addDayEventEle = document.getElementById("add-event");
    this.dayEventsEle = document.getElementById("day-events");

    this.dayEventAddForm = {
      cancelBtn: document.getElementById("add-event-cancel"),
      addBtn: document.getElementById("add-event-save"),
      nameEvent:  document.getElementById("input-add-event-name"),
      startTime:  document.getElementById("input-add-event-start-time"),
      endTime:  document.getElementById("input-add-event-end-time"),
      startAMPM:  document.getElementById("input-add-event-start-ampm"),
      endAMPM:  document.getElementById("input-add-event-end-ampm")
    };
    this.dayEventsList = document.getElementById("day-events-list");
    this.dayEventBoxEle = document.getElementById("add-day-event-box");

    /* Start the app */
    this.showView(date);
    this.todayIsSpan.textContent = this.days[date.getDay()] + ", " + date.getDate() +" " + this.months2[date.getMonth()];
    this.addEventListeners();


  }
  CalendarApp.prototype.addEventListeners = function(){

    if (this.calendar) this.calendar.addEventListener("click", this.mainCalendarClickClose.bind(this));
    // this.todayIsSpan.addEventListener("click", this.showView.bind(this));
    if (this.calendarMonthLastDiv) this.calendarMonthLastDiv.addEventListener("click", this.showNewMonth.bind(this));
    if (this.calendarMonthLastDiv2) this.calendarMonthLastDiv2.addEventListener("click", this.showNewMonth.bind(this));
    if (this.calendarMonthNextDiv) this.calendarMonthNextDiv.addEventListener("click", this.showNewMonth.bind(this));
    if (this.calendarMonthNextDiv2) this.calendarMonthNextDiv2.addEventListener("click", this.showNewMonth.bind(this));
    // this.dayViewExitEle.addEventListener("click", this.closeDayWindow.bind(this));
    // this.dayViewDateEle.addEventListener("click", this.showNewMonth.bind(this));
    // this.addDayEventEle.addEventListener("click", this.addNewEventBox.bind(this));
    // this.dayEventAddForm.cancelBtn.addEventListener("click", this.closeNewEventBox.bind(this));
    // this.dayEventAddForm.cancelBtn.addEventListener("keyup", this.closeNewEventBox.bind(this));

    // this.dayEventAddForm.startTime.addEventListener("keyup",this.inputChangeLimiter.bind(this));
    // this.dayEventAddForm.startAMPM.addEventListener("keyup",this.inputChangeLimiter.bind(this));
    // this.dayEventAddForm.endTime.addEventListener("keyup",this.inputChangeLimiter.bind(this));
    // this.dayEventAddForm.endAMPM.addEventListener("keyup",this.inputChangeLimiter.bind(this));
    // this.dayEventAddForm.addBtn.addEventListener("click",this.saveAddNewEvent.bind(this));

      };
      const prevNextIcon = document.querySelectorAll(".calendar__control-panel span");

  CalendarApp.prototype.showView = function(date){
    if ( !date || (!(date instanceof Date)) ) date = new Date();
    var now = new Date(date),
        y = now.getFullYear(),
        m = now.getMonth();
    var today = new Date();

    var lastDayOfM = new Date(y, m + 1, 0).getDate();
    var startingD = new Date(y, m, 0).getDay();
    var lastM = new Date(y, now.getMonth()-1, 1);
    var lastY = new Date(y-1, 1);
    var nowM = new Date(y, now.getMonth(), 0);
    var nextM = new Date(y, now.getMonth()+1, 1);
    var nextY = new Date(y+1, 1);
    var lastDateofLastMonth = new Date(y, m, 0).getDate();
    var lastDayofMonth = new Date(y, m, lastDayOfM).getDay();
    var firstDateOfMonth = new Date(y, m, 1).getDay();


          if(this.calendarMonthDiv !== null) {
              this.calendarMonthDiv.classList.remove("cview__month-activate");
              this.calendarMonthDiv.classList.add("cview__month-reset");

              while(this.calendarView.firstChild){
                  this.calendarView.removeChild(this.calendarView.firstChild);
              }
          }


    const daysTag = document.querySelector (".calendar--view1");
    const monthsTag = document.querySelector (".calendar--view1-month");

    let liTag = "";
    let liTag2 = "";
    // function dayClick(){
    //     this.showDay.bind(this);
    //   }


          for(let i = startingD; i > 0; i--){
              liTag += `<div class="inactive cview--date">${lastDateofLastMonth - i + 1}</div>`;


          }


  for (let i = 0; i < 12; i++) {
    var _month = new Date().getMonth(y,i);
    let isToday = i === today.getMonth()
                 && y === new Date().getFullYear() ? "today" : "";

    liTag2 += `<div  data-date="${_month}" class="cview--date grid_item ${isToday}">${this.months3[y,i] }</div>`;

}
  for (let i = 1; i <= lastDayOfM; i++) {
    var _date = new Date(y, m ,i);
    let isToday = i === today.getDate() && m === new Date().getMonth()
                 && y === new Date().getFullYear() ? "today" : "";

              liTag += `<div  data-date="${_date}" class="cview--date ${isToday}">${i}</div>`;

          }


    let n = 42 - startingD - lastDayOfM;
    for (let i = lastDayofMonth, j=0;j<n; i++,j++) { // creating li of previous month last days
      // var _date2 = new Date(y, m+1 ,i);
      liTag += `<div class="inactive cview--date">${i - lastDayofMonth + 1}</div>`;

    }

    let n2 = 16 - 12;
    for (let i = 12, j=0;j<n2; i++,j++) { // creating li of previous month last days
      liTag2 += `<div  class="inactive cview--date grid_item">${this.months3[y,now.getMonth(),i-12]}</div>`;

    }

    if (daysTag) daysTag.innerHTML = liTag;
    if (monthsTag) monthsTag.innerHTML = liTag2;


          for(let div of document.querySelectorAll('#dates div')){

              div.onclick = this.showDay.bind(this);

    }
    for (let div of document.querySelectorAll ('#dates-months div')) {

      div.onclick = this.showNewMonth3.bind(this);

    }

          prevNextIcon.forEach(
              icon => {
                  icon.addEventListener(
                  "click", () => {
                          m = icon.id === 'prev' ? m - 1 : m + 1;
                          if(m < 0 || m > 11) {
                              date = new Date(y, m);
                              y = date.getFullYear();
                              m = date.getMonth();

              date = new Date();
          }

      })

  });
    var _that = this;
    setTimeout(function(){
      _that.calendarMonthDiv.classList.add("cview__month-activate");
    }, 50);
    setTimeout(function(){
      _that.calendarMonthDiv2.classList.add("cview__month-activate");
    }, 50);

    if (this.calendarMonthDiv) this.calendarMonthDiv.textContent = this.months[now.getMonth()] + ", " + now.getFullYear();
    if (this.calendarMonthDiv2) this.calendarMonthDiv2.textContent = now.getFullYear();
    if (this.calendarMonthDiv) this.calendarMonthDiv.setAttribute("data-date", now);
    if (this.calendarMonthDiv2) this.calendarMonthDiv2.setAttribute("data-date", y);


    // this.calendarMonthLastDiv.textContent = "← " + this.months[lastM.getMonth()];
    if (this.calendarMonthLastDiv) this.calendarMonthLastDiv.setAttribute("data-date", lastM);
    if (this.calendarMonthLastDiv2) this.calendarMonthLastDiv2.setAttribute("data-date", lastY);

    // this.calendarMonthNextDiv.textContent = this.months[nextM.getMonth()] + " →";
    if (this.calendarMonthNextDiv) this.calendarMonthNextDiv.setAttribute("data-date", nextM);
    if (this.calendarMonthNextDiv2) this.calendarMonthNextDiv2.setAttribute("data-date", nextY);

  }
  CalendarApp.prototype.showDay = function(e, dayEle) {
    e.stopPropagation();
    if ( !dayEle ) {
      dayEle = e.currentTarget;
    }
    var dayDate = new Date(dayEle.getAttribute('data-date'));

    this.calDaySelected = dayEle;

    this.openDayWindow(dayDate);



  };

  CalendarApp.prototype.openDayWindow = function(date){

    var now = new Date();
    var day = new Date(date);
    this.dayViewDateEle.textContent = this.days[day.getDay()] + ", " + day.getDate() +" " + this.months2[day.getMonth()];
    this.dayViewDateEle.setAttribute('data-date', day);
    this.dayViewEle.classList.add("calendar--day-view-active");

    /* Contextual lang changes based on tense. Also show btn for scheduling future events */
    var _dayTopbarText = '';
    if ( day < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
      _dayTopbarText = "had ";
      this.addDayEventEle.style.display = "none";
    } else {
       _dayTopbarText = "have ";
       this.addDayEventEle.style.display = "inline";
    }
    this.addDayEventEle.setAttribute("data-date", day);

    var eventsToday = this.showEventsByDay(day);
    if ( !eventsToday ) {
      _dayTopbarText += "no ";
      var _rand = Math.round(Math.random() * ((this.quotes.length - 1 ) - 0) + 0);
      this.dayInspirationalQuote.textContent = this.quotes[_rand];
    } else {
      _dayTopbarText += eventsToday.length + " ";
      this.dayInspirationalQuote.textContent = null;
    }
    //this.dayEventsList.innerHTML = this.showEventsCreateHTMLView(eventsToday);
    while(this.dayEventsList.firstChild) {
      this.dayEventsList.removeChild(this.dayEventsList.firstChild);
    }

    this.dayEventsList.appendChild(this.showEventsCreateElesView(eventsToday));


    this.dayEventsEle.textContent = _dayTopbarText + "events on " + this.months[day.getMonth()] + " " + day.getDate() + ", " + day.getFullYear();


  };

      CalendarApp.prototype.showEventsCreateElesView = function (events) {
          var ul = document.createElement("ul");
          ul.className = 'day-event-list-ul';
          events = this.sortEventsByTime(events);
          var _this = this;
          events.forEach(
              function (event) {
                  var _start = new Date(event.startTime);
                  var _end = new Date(event.endTime);
                  var idx = event.index;
                  var li = document.createElement("li");
                  li.className = "event-dates";
                  // li.innerHtml
                  var html = "<span class='start-time'>" + _start.toLocaleTimeString(
                      navigator.language, {
                          hour: '2-digit',
                          minute: '2-digit'
                      }
                  ) + "</span> <small>through</small> ";
                  html += "<span class='end-time'>" + _end.toLocaleTimeString(
                      navigator.language, {
                          hour: '2-digit',
                          minute: '2-digit'
                      }
                  ) + ((_end.getDate() != _start.getDate()) ? ' <small>on ' + _end.toLocaleDateString() + "</small>" : '') + "</span>";


                  html += "<span class='event-name'>" + event.name + "</span>";

                  var div = document.createElement("div");
                  div.className = "event-dates";
                  div.innerHTML = html;

                  var deleteBtn = document.createElement("span");
                  var deleteText = document.createTextNode("delete");
                  deleteBtn.className = "event-delete";
                  deleteBtn.setAttribute("data-idx", idx);
                  deleteBtn.appendChild(deleteText);
                  deleteBtn.onclick = _this.deleteEvent.bind(_this);

                  div.appendChild(deleteBtn);

                  li.appendChild(div);
                  ul.appendChild(li);
              }
          );
          return ul;
      };


      CalendarApp.prototype.mainCalendarClickClose = function (e) {
          if(e.currentTarget != e.target) {
              return;
          }

          // this.dayViewEle.classList.remove("calendar--day-view-active");
          this.closeNewEventBox();
      };



  CalendarApp.prototype.showNewMonth = function(e){
    var date = e.currentTarget.dataset.date;
    var newMonthDate = new Date(date);
    this.showView(newMonthDate);
    // this.closeDayWindow();
    return true;
  };
  CalendarApp.prototype.showNewMonth3 = function(e){
    var date = e.currentTarget.dataset.date;
    var newMonthDate = new Date(nextM);
    this.showView(newMonthDate);
    // this.closeDayWindow();
    return true;
  };

    const toggle = () => document.querySelectorAll('body')
        .forEach(body => body.classList.toggle('fixed-page'))


    const openModal = document.querySelector('#openModal');
    const openCalendar = document.querySelector('a[href="#openCalendar"]');

    openModal && openModal.addEventListener('change', toggle);


    openCalendar && openCalendar.addEventListener('click', function () {
        if (openModal) openModal.checked = !openModal.checked;
    });

    const btn = document.getElementById('calendar-month');
    const btnNew = document.getElementById('calendar-month2');
    const btn1 = document.getElementById('active_month');
    const btn2 = document.getElementById('inactive_days');
    const btn3 = document.getElementById('monthSwitch');
    const btn4 = document.getElementById('yearSwitch');

    btn && btn.addEventListener('click', function(){
        if (btn3) btn3.classList.add('inactive')
        if (btn4) btn4.classList.remove('inactive')
        if (btn1 && btn1.classList.contains('active'))
        {
            if (btn1) btn1.classList.remove('active')
            if (btn2) btn2.classList.remove('inactive')

            return
        }
        if (btn1) btn1.classList.add('active');
        if (btn2) btn2.classList.add('inactive');
        //  btn3.classList.remove('inactive');
    });
    btnNew && btnNew.addEventListener('click', function(){
        if (btn3) btn3.classList.remove('inactive')
        if (btn4) btn4.classList.add('inactive')
        if (btn1 && btn1.classList.contains('active'))
        {
            if (btn1) btn1.classList.remove('active')
            if (btn2) btn2.classList.remove('inactive')

            return
        }
        if (btn1) btn1.classList.add('active');
        if (btn2) btn2.classList.add('inactive');
    });

    var calendar = new CalendarApp();
    console.log(calendar);


}
